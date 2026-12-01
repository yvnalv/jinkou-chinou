"""Generate the extra reel SFX with numpy only -> public/sfx/*.wav (48 kHz mono, 16-bit):

  riser.wav   1.5 s noise + rising sweep, swells into the payoff ("yang terakhir ini juaranya")
  impact.wav  1.0 s pitch-dropping sub thump + bright burst, lands on the payoff word
  swish.wav   0.38 s band sweep for zoom moves and capture cuts

  python scripts/make_sfx.py [--out public/sfx]     (needs numpy, for example the alignment venv)
The files are already bundled; rerun only to change them. Deterministic (fixed seed).
"""
import argparse
import os
import sys
import wave

try:
    import numpy as np
except ImportError:
    sys.exit("error: needs numpy (pip install numpy, or run with the alignment venv)")

SR = 48000
_ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
_ap.add_argument("--out", default=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "sfx"), help="output folder (default public/sfx)")
OUT = _ap.parse_args().out
rng = np.random.default_rng(7)


def lowpass(x, cutoff_hz):
    """One-pole low-pass with a per-sample cutoff (array or scalar)."""
    c = np.broadcast_to(np.asarray(cutoff_hz, dtype=np.float64), x.shape)
    a = np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc
        y[i] = acc
    return y


def save(name, x, peak_db=-3.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (peak_db / 20)
    fade = int(0.004 * SR)
    x[:fade] *= np.linspace(0, 1, fade)
    x[-fade:] *= np.linspace(1, 0, fade)
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print(name, f"{len(x) / SR:.2f}s")


os.makedirs(OUT, exist_ok=True)

# riser: noise + rising sine sweep, cutoff opening up, exponential swell, hard stop
n = int(1.5 * SR); t = np.arange(n) / SR; p = t / t[-1]
freq = 180 * (7 ** p)
sweep = np.sin(2 * np.pi * np.cumsum(freq) / SR) + 0.35 * np.sin(2 * np.pi * np.cumsum(freq * 2.01) / SR)
noise = lowpass(rng.standard_normal(n), 300 + 7000 * p ** 2)
riser = (0.55 * sweep + 0.8 * noise) * (p ** 2.2)
riser[-int(0.02 * SR):] *= np.linspace(1, 0, int(0.02 * SR))
save("riser.wav", riser, -4.0)

# impact: pitch-dropping sub thump + short bright noise burst
n = int(1.0 * SR); t = np.arange(n) / SR
f = 40 + 70 * np.exp(-t * 18)
thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
burst = lowpass(rng.standard_normal(n), 2500) * np.exp(-t * 40)
save("impact.wav", thump + 0.6 * burst, -2.0)

# swish: band of noise sweeping up then down under a bell envelope (zoom moves)
n = int(0.38 * SR); t = np.arange(n) / SR; p = t / t[-1]
bell = np.sin(np.pi * p) ** 2
hp_in = rng.standard_normal(n)
sw = lowpass(hp_in, 600 + 5200 * np.sin(np.pi * p)) - lowpass(hp_in, 250)
save("swish.wav", sw * bell, -6.0)
