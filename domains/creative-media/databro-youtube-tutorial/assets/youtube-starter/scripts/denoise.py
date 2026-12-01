#!/usr/bin/env python3
"""Remove steady background noise (fan, AC hum) from the prepared takes before sync.

Stationary spectral gating, numpy only:
  1. STFT (2048 / hop 512, Hann).
  2. Noise profile per frequency bin from the quietest frames of each take (the fan between words).
  3. Soft mask: bins above (noise mean + n_std * noise std) in dB pass, the rest are lowered by
     `--reduce` (0.9 = about -20 dB). The mask is smoothed over time and frequency so speech
     stays natural and there is no "musical noise".
  4. High-pass below 75 Hz (fan rumble), inverse STFT.

Run it once after prepare_takes.py and before sync_voiceover.py:
  python scripts/denoise.py [--reduce 0.9] [--n-std 1.5]
Reads vo/raw/s<N>-48k.wav (keeps the original as vo/raw/s<N>-48k.orig.wav), rewrites vo/raw/s<N>-48k.wav,
and also writes a cleaned 16 kHz vo/raw/s<N>.wav for the aligner. Prints the noise floor before and after.
"""
import argparse
import glob
import os
import re
import shutil
import sys

try:
    import numpy as np
except ImportError:
    sys.exit("error: needs numpy (pip install numpy, or run with the alignment venv)")

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from media import ROOT, find_ffmpeg, run_ffmpeg  # noqa: E402

N_FFT, HOP = 2048, 512


def read_wav(path):
    import wave
    with wave.open(path, "rb") as w:
        sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
    return (x.reshape(-1, ch).mean(axis=1) if ch > 1 else x), sr


def write_wav(path, x, sr):
    import wave
    y = np.clip(x, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((y * 32767).astype(np.int16).tobytes())


def stft(x):
    win = np.hanning(N_FFT).astype(np.float32)
    pad = np.pad(x, (N_FFT // 2, N_FFT // 2 + N_FFT), mode="reflect")
    n = 1 + (len(pad) - N_FFT) // HOP
    frames = np.lib.stride_tricks.as_strided(pad, shape=(n, N_FFT), strides=(pad.strides[0] * HOP, pad.strides[0]))
    return np.fft.rfft(frames * win, axis=1), win


def istft(S, win, length):
    frames = np.fft.irfft(S, n=N_FFT, axis=1) * win
    out = np.zeros(HOP * (len(frames) - 1) + N_FFT, dtype=np.float64)
    norm = np.zeros_like(out)
    for i, f in enumerate(frames):
        out[i * HOP: i * HOP + N_FFT] += f
        norm[i * HOP: i * HOP + N_FFT] += win ** 2
    out /= np.maximum(norm, 1e-8)
    return out[N_FFT // 2: N_FFT // 2 + length].astype(np.float32)


def smooth(m, t=5, f=5):
    """Box blur over time (frames) and frequency (bins)."""
    k_t = np.ones(t) / t
    k_f = np.ones(f) / f
    m = np.apply_along_axis(lambda c: np.convolve(c, k_t, mode="same"), 0, m)
    return np.apply_along_axis(lambda r: np.convolve(r, k_f, mode="same"), 1, m)


def floor_db(x, sr):
    """Noise floor: RMS of the quietest 10% of 50 ms windows, in dBFS."""
    w = int(0.05 * sr)
    r = np.sqrt(np.mean(x[: len(x) // w * w].reshape(-1, w) ** 2, axis=1) + 1e-12)
    return 20 * np.log10(np.percentile(r, 10) + 1e-12), 20 * np.log10(np.percentile(r, 95) + 1e-12)


def denoise(x, sr, reduce, n_std):
    S, win = stft(x)
    mag = np.abs(S)
    db = 20 * np.log10(mag + 1e-10)
    energy = db.mean(axis=1)
    quiet = energy <= np.percentile(energy, 15)
    mu, sd = db[quiet].mean(axis=0), db[quiet].std(axis=0)
    thresh = mu + n_std * sd
    soft = 1 / (1 + np.exp(np.clip(-(db - thresh) / 2.0, -60, 60)))  # 0 below the noise threshold, 1 well above it
    mask = smooth(soft, t=5, f=5)
    gain = 1 - reduce * (1 - mask)
    freqs = np.fft.rfftfreq(N_FFT, 1 / sr)
    hp = np.clip((freqs - 55) / 40, 0, 1)  # 0 below 55 Hz, full from 95 Hz
    return istft(S * gain * hp, win, len(x))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--reduce", type=float, default=0.9, help="how much of the noise to remove (0..1, default 0.9 = about -20 dB)")
    ap.add_argument("--n-std", type=float, default=1.5, help="gate threshold above the noise mean, in noise std devs (default 1.5)")
    a = ap.parse_args()
    ffmpeg = find_ffmpeg()
    raw = os.path.join(ROOT, "vo", "raw")
    takes = sorted(glob.glob(os.path.join(raw, "s*-48k.wav")), key=lambda p: int(re.search(r"s(\d+)-48k", p).group(1)))
    takes = [p for p in takes if not p.endswith(".orig.wav")]
    if not takes:
        sys.exit("error: no vo/raw/s<N>-48k.wav; run prepare_takes.py first")
    for p in takes:
        orig = p.replace("-48k.wav", "-48k.orig.wav")
        if not os.path.exists(orig):
            shutil.copyfile(p, orig)
        x, sr = read_wav(orig)
        y = denoise(x, sr, a.reduce, a.n_std)
        write_wav(p, y, sr)
        # 16 kHz copy for the aligner, through ffmpeg's resampler (anti-aliased)
        run_ffmpeg(ffmpeg, "-i", p, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", p.replace("-48k.wav", ".wav"))
        nb, sb = floor_db(x, sr)
        na, sa = floor_db(y, sr)
        print(f"{os.path.basename(p):<12} noise floor {nb:6.1f} -> {na:6.1f} dBFS ({na - nb:+5.1f} dB), speech peaks {sb:6.1f} -> {sa:6.1f} dBFS")


if __name__ == "__main__":
    main()
