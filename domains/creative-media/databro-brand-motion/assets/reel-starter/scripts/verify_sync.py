"""Verify caption sync on the rendered MP4: forced-align each scene's words on the final audio and compare
every caption start with the first word it names. Run with the alignment venv:
  <venv python> scripts/verify_sync.py out/reel.mp4 --model <mms-fa dir>
Exit code 0 (PASS) when the mean absolute offset is under 0.1 s and no caption is off by more than 0.25 s.
"""
import argparse, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

ap = argparse.ArgumentParser(description=__doc__); ap.add_argument("mp4"); ap.add_argument("--model", default=os.environ.get("DATABRO_ALIGN_MODEL")); a = ap.parse_args()
if not a.model or not os.path.isfile(os.path.join(a.model, "vocab.json")):
    sys.exit("error: aligner model folder not found; pass --model or set DATABRO_ALIGN_MODEL")
from sync_voiceover import ROOT, ff, read_wav, chunk_words, align, need_ml, write_wav  # noqa: E402
need_ml()
import numpy as np  # noqa: E402
from transformers import Wav2Vec2ForCTC  # noqa: E402
wav = os.path.join(ROOT, "vo/tmp/final-16k.wav")
ff("-i", a.mp4, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", wav)
x, sr = read_wav(wav)
script = json.load(open(os.path.join(ROOT, "src/data/script.json"), encoding="utf-8"))
tl = json.load(open(os.path.join(ROOT, "src/data/timeline.json"), encoding="utf-8"))
vocab = json.load(open(os.path.join(a.model, "vocab.json"))); model = Wav2Vec2ForCTC.from_pretrained(a.model).eval()
caps, ci, offs = tl["captions"], 0, []
for sc, t in zip(script["scenes"], tl["scenes"]):
    s0 = t["voFrom"] / 30 - 0.2; s1 = (t["voFrom"] + t["voFrames"]) / 30 + 0.2
    seg = os.path.join(ROOT, "vo/tmp/verify.wav"); write_wav(seg, x[int(s0 * sr): int(s1 * sr)], sr)
    chunks = [chunk_words(c["text"]) for c in sc["chunks"]]
    ali, _ = align(model, vocab, seg, [w for c in chunks for w in c])
    k = 0
    for c in chunks:
        spoken = s0 + ali[k]["start"]; shown = caps[ci]["startFrame"] / 30
        offs.append(shown - spoken); k += len(c); ci += 1
    print(f"{sc['id']:<22} mean offset {np.mean(offs[-len(chunks):]):+.3f}s  max |offset| {np.max(np.abs(offs[-len(chunks):])):.3f}s")
print(f"ALL: {len(offs)} captions, mean offset {np.mean(offs):+.3f}s, mean |offset| {np.mean(np.abs(offs)):.3f}s, max |offset| {np.max(np.abs(offs)):.3f}s")
ok = np.mean(np.abs(offs)) < 0.1 and np.max(np.abs(offs)) < 0.25
print("PASS" if ok else "FAIL: re-run sync_voiceover.py and build_timeline.py --alignment, then re-render")
sys.exit(0 if ok else 1)
