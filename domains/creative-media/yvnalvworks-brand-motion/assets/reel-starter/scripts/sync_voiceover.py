#!/usr/bin/env python3
"""Sync Yovan's recorded takes (one per scene) to the reel.

For each scene of src/data/reel.json:
  1. Forced-align its spoken words (MMS-300m CTC, torchaudio forced_align) on the raw take.
  2. Trim silence (0.10 s pre-roll, 0.25 s post-roll) and shorten pauses longer than 0.9 s to 0.6 s
     (cut in the middle, with 15 ms fades).
  3. Speed up with atempo, pitch kept (default 1.1x).
  4. Two-pass loudnorm to --lufs (default -14 LUFS, true peak -1 dBTP). --gain adds volume on top,
     with peaks limited.
  5. Map every word time through those edits.
Each caption cue starts on its first spoken word and ends on its last.

Run with an interpreter that has torch, torchaudio, transformers and numpy (references/voiceover-sync.md):
  <venv python> scripts/sync_voiceover.py [--model <mms-fa dir>] [--speed 1.1] [--lufs -14] [--gain 1.0]
  (the model defaults to $YVNALVWORKS_ALIGN_MODEL)

Reads:  vo/raw/s<N>.wav (16 kHz) and vo/raw/s<N>-48k.wav (from prepare_takes.py and denoise.py), src/data/reel.json
Writes: public/vo/s<N>.wav, src/data/alignment.json, vo/words.json
Then run build_timeline.py --alignment src/data/alignment.json.
"""
import argparse
import json
import os
import subprocess
import sys
import wave

try:
    import numpy as np
    import torch
    import torchaudio.functional as F
    from transformers import Wav2Vec2ForCTC
    MISSING = None
except ImportError as exc:  # reported in main() with an install hint, so --help still works anywhere
    MISSING = exc


def need_ml():
    if MISSING:
        sys.exit(f"error: {MISSING}. Run this with the alignment venv: pip install torch torchaudio transformers numpy")


HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
sys.path.insert(0, HERE)
from en_text import words_of  # noqa: E402
from media import find_ffmpeg  # noqa: E402

FFMPEG = None  # resolved in main() from --ffmpeg, Remotion's bundled ffmpeg, or PATH
PRE, POST, MAX_GAP, NEW_GAP, FADE = 0.10, 0.25, 0.9, 0.6, 0.015


def read_wav(path):
    with wave.open(path) as w:
        sr, n = w.getframerate(), w.getnframes()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    return x, sr


def write_wav(path, x, sr):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


def ff(*args, tries=3):
    """Run ffmpeg. One filter thread: with torch loaded in this process, the bundled ffmpeg 7.1 sometimes trips
    "Assertion best_input >= 0" in its threaded filter graph (2026-12-01); retry any crash that still happens."""
    for attempt in range(tries):
        r = subprocess.run([FFMPEG or find_ffmpeg(), "-nostdin", "-hide_banner", "-filter_threads", "1", "-y", *args], stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding="utf-8", errors="replace")
        if r.returncode == 0:
            return r.stderr
        if "Assertion" not in r.stderr or attempt == tries - 1:
            raise RuntimeError(r.stderr[-1500:])


def limit(x, sr, ceiling=0.891, look=0.005, release=0.08):
    """Lookahead peak limiter (ceiling -1 dBFS): gain = min(1, ceiling / peak in window), smooth release."""
    w = max(1, int(look * sr))
    pad = np.pad(np.abs(x), (w, w), mode="edge")
    peak = np.lib.stride_tricks.sliding_window_view(pad, 2 * w + 1).max(axis=1)
    g = np.minimum(1.0, ceiling / np.maximum(peak, 1e-9))
    r = np.exp(-1.0 / (release * sr))
    out = np.empty_like(g)
    cur = 1.0
    for i, gi in enumerate(g):  # instant attack (the window already looks ahead), exponential release
        cur = gi if gi < cur else gi + (cur - gi) * r
        out[i] = cur
    return x * out


def chunk_words(text):
    """Spoken aligner words of a caption cue (numbers and acronyms spelled the way they are said)."""
    return words_of(text)


def align(model, vocab, wav16, words):
    x, sr = read_wav(wav16)
    assert sr == 16000, f"{wav16} must be 16 kHz"
    n = len(x)
    xn = (x - x.mean()) / (x.std() + 1e-7)
    unknown = sorted({ch for w in words for ch in w if ch not in vocab})
    if unknown:
        sys.exit(f"error: characters {unknown} are not in the aligner vocabulary; fix the cue text or en_text.SAY")
    targets = [vocab[ch] for w in words for ch in w]
    with torch.inference_mode():
        lp = torch.log_softmax(model(torch.from_numpy(xn).unsqueeze(0)).logits.float(), dim=-1)
        ali, scores = F.forced_align(lp, torch.tensor([targets], dtype=torch.int32), blank=vocab["<blank>"])
    spans = F.merge_tokens(ali[0], scores[0].exp())
    ratio = n / lp.size(1) / sr
    out, k = [], 0
    for w in words:
        sp = spans[k: k + len(w)]
        k += len(w)
        out.append({"w": w, "start": sp[0].start * ratio, "end": sp[-1].end * ratio,
                    "score": float(np.mean([s.score for s in sp]))})
    return out, n / sr


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--speed", type=float, default=1.1, help="voice speed-up (default 1.1, Yovan's choice since 2026-12-01; 1.2 only when asked)")
    ap.add_argument("--gain", type=float, default=1.0, help="linear volume after loudnorm (peaks limited at -1 dBFS)")
    ap.add_argument("--lufs", type=float, default=-14.0, help="integrated loudness target (default -14, loud and clear for Reels and TikTok)")
    ap.add_argument("--tp", type=float, default=-1.0, help="true-peak ceiling in dBTP (default -1.0)")
    ap.add_argument("--model", default=os.environ.get("YVNALVWORKS_ALIGN_MODEL"), help="folder of MahmoudAshraf/mms-300m-1130-forced-aligner (config.json, vocab.json, weights); default $YVNALVWORKS_ALIGN_MODEL")
    ap.add_argument("--ffmpeg", help="path to ffmpeg (default: Remotion's bundled ffmpeg, then PATH)")
    a = ap.parse_args()
    need_ml()
    if not a.model or not os.path.isfile(os.path.join(a.model, "vocab.json")):
        sys.exit("error: aligner model folder not found; pass --model or set YVNALVWORKS_ALIGN_MODEL (references/voiceover-sync.md)")
    global FFMPEG
    FFMPEG = find_ffmpeg(a.ffmpeg)

    reel = json.load(open(os.path.join(ROOT, "src/data/reel.json"), encoding="utf-8"))
    vocab = json.load(open(os.path.join(a.model, "vocab.json"), encoding="utf-8"))
    model = Wav2Vec2ForCTC.from_pretrained(a.model).eval()
    os.makedirs(os.path.join(ROOT, "public/vo"), exist_ok=True)
    tmp = os.path.join(ROOT, "vo/tmp")
    os.makedirs(tmp, exist_ok=True)

    alignment, debug = {}, {}
    for i, sc in enumerate(reel["scenes"], 1):
        sid = f"s{i}"
        raw16 = os.path.join(ROOT, f"vo/raw/{sid}.wav")
        if not os.path.isfile(raw16):
            sys.exit(f"error: {raw16} missing; run scripts/prepare_takes.py (one take per scene, {len(reel['scenes'])} scenes)")
        chunks = [chunk_words(c[0]) for c in sc["cues"]]
        words = [w for c in chunks for w in c]
        firsts, lasts, k = [], [], 0
        for c in chunks:
            firsts.append(k)
            k += len(c)
            lasts.append(k - 1)
        ali, take_len = align(model, vocab, raw16, words)

        # kept intervals in the raw take
        t0 = max(0.0, ali[0]["start"] - PRE)
        t1 = min(take_len, ali[-1]["end"] + POST)
        cuts = []
        for w0, w1 in zip(ali, ali[1:]):
            gap = w1["start"] - w0["end"]
            if gap > MAX_GAP:
                mid, half = (w0["end"] + w1["start"]) / 2, (gap - NEW_GAP) / 2
                cuts.append((mid - half, mid + half))
        keep, cur = [], t0
        for c0, c1 in cuts:
            keep.append((cur, c0))
            cur = c1
        keep.append((cur, t1))

        def mapped(t):
            acc = 0.0
            for s0, s1 in keep:
                if t <= s1:
                    return acc + max(0.0, t - s0)
                acc += s1 - s0
            return acc

        # cut + fade at 48 kHz, then atempo + two-pass loudnorm
        x, sr = read_wav(os.path.join(ROOT, f"vo/raw/{sid}-48k.wav"))
        fl = int(FADE * sr)
        parts = []
        for s0, s1 in keep:
            seg = x[int(s0 * sr): int(s1 * sr)].copy()
            if len(seg) > 2 * fl:
                seg[:fl] *= np.linspace(0, 1, fl)
                seg[-fl:] *= np.linspace(1, 0, fl)
            parts.append(seg)
        edited = os.path.join(tmp, f"{sid}-edit.wav")
        write_wav(edited, np.concatenate(parts), sr)
        chain = f"atempo={a.speed}"
        stats = ff("-i", edited, "-af", f"{chain},loudnorm=I={a.lufs}:TP={a.tp}:LRA=11:print_format=json", "-f", "null", "-")
        m = json.loads(stats[stats.rindex("{"): stats.rindex("}") + 1])
        ln = (f"loudnorm=I={a.lufs}:TP={a.tp}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
              f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
        out = os.path.join(ROOT, f"public/vo/{sid}.wav")
        ff("-i", edited, "-af", f"{chain},{ln}", "-ar", "48000", "-ac", "1", out)
        if a.gain != 1.0:
            y, ysr = read_wav(out)
            write_wav(out, limit(y * a.gain, ysr), ysr)
        clip_len = read_wav(out)[0].size / 48000

        at = lambda t: round(mapped(t) / a.speed, 3)  # noqa: E731  raw take time -> clip time
        alignment[sid] = {
            "name": sc.get("name", sid), "clip": f"vo/{sid}.wav", "speechSeconds": round(clip_len, 3),
            "cues": [{"start": at(ali[f]["start"]), "end": at(ali[l]["end"])} for f, l in zip(firsts, lasts)],
            "words": [{"w": w["w"], "start": at(w["start"]), "end": at(w["end"])} for w in ali],
        }
        debug[sid] = {"takeSeconds": round(take_len, 2), "keptSeconds": round(sum(s1 - s0 for s0, s1 in keep), 2),
                      "pausesTrimmedSeconds": round(sum(c1 - c0 for c0, c1 in cuts), 2), "clipSeconds": round(clip_len, 2),
                      "loudnessInLufs": m["input_i"],
                      "words": [{**w, "start": round(w["start"], 3), "end": round(w["end"], 3), "score": round(w["score"], 3)} for w in ali]}
        low = [w["w"] for w in ali if w["score"] < 0.3]
        print(f"{sid} {sc.get('name', ''):<20} take {take_len:5.2f}s -> clip {clip_len:5.2f}s, pauses trimmed "
              f"{debug[sid]['pausesTrimmedSeconds']:.2f}s, loudness in {m['input_i']} LUFS"
              + (f", low-confidence words: {low}" if low else ""))

    json.dump({"speed": a.speed, "gain": a.gain, "lufs": a.lufs, "scenes": alignment},
              open(os.path.join(ROOT, "src/data/alignment.json"), "w", encoding="utf-8"), indent=1)
    json.dump(debug, open(os.path.join(ROOT, "vo/words.json"), "w", encoding="utf-8"), indent=1)
    print("next: python scripts/build_timeline.py --alignment src/data/alignment.json")


if __name__ == "__main__":
    main()
