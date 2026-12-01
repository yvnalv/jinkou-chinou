#!/usr/bin/env python3
"""Verify caption sync on a rendered MP4: forced-align each scene's words on the final audio and compare every
caption start (src/data/captions.json) with the first word it names. Run with the alignment venv:

  <venv python> scripts/verify_sync.py out/reel-captions.mp4 [--model <mms-fa dir>]   (default $YVNALVWORKS_ALIGN_MODEL)

Exit 0 (PASS) when the mean absolute offset is under 0.1 s and no caption is off by more than 0.25 s.
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("mp4")
    ap.add_argument("--model", default=os.environ.get("YVNALVWORKS_ALIGN_MODEL"))
    a = ap.parse_args()
    if not a.model or not os.path.isfile(os.path.join(a.model, "vocab.json")):
        sys.exit("error: aligner model folder not found; pass --model or set YVNALVWORKS_ALIGN_MODEL")
    from sync_voiceover import ROOT, align, chunk_words, ff, need_ml, read_wav, write_wav
    need_ml()
    import numpy as np
    from transformers import Wav2Vec2ForCTC

    os.makedirs(os.path.join(ROOT, "vo/tmp"), exist_ok=True)
    wav = os.path.join(ROOT, "vo/tmp/final-16k.wav")
    ff("-i", a.mp4, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", wav)
    x, sr = read_wav(wav)
    reel = json.load(open(os.path.join(ROOT, "src/data/reel.json"), encoding="utf-8"))
    scenes = json.load(open(os.path.join(ROOT, "src/data/scenes.json"), encoding="utf-8"))
    caps = json.load(open(os.path.join(ROOT, "src/data/captions.json"), encoding="utf-8"))
    vocab = json.load(open(os.path.join(a.model, "vocab.json"), encoding="utf-8"))
    model = Wav2Vec2ForCTC.from_pretrained(a.model).eval()
    ci, offs = 0, []
    for sc, t in zip(reel["scenes"], scenes):
        s0, s1 = max(0.0, t["voStart"] - 0.2), t["voEnd"] + 0.2
        seg = os.path.join(ROOT, "vo/tmp/verify.wav")
        write_wav(seg, x[int(s0 * sr): int(s1 * sr)], sr)
        chunks = [chunk_words(c[0]) for c in sc["cues"]]
        ali, _ = align(model, vocab, seg, [w for c in chunks for w in c])
        k, mine = 0, []
        for c in chunks:
            mine.append(caps[ci]["start"] - (s0 + ali[k]["start"]))
            k += len(c)
            ci += 1
        offs += mine
        print(f"{t['id']:<4} {sc.get('name', '')[:22]:<22} mean offset {np.mean(mine):+.3f}s  max |offset| {np.max(np.abs(mine)):.3f}s")
    offs = np.array(offs)
    print(f"ALL: {len(offs)} captions, mean offset {offs.mean():+.3f}s, mean |offset| {np.abs(offs).mean():.3f}s, max |offset| {np.abs(offs).max():.3f}s")
    ok = np.abs(offs).mean() < 0.1 and np.abs(offs).max() < 0.25
    print("PASS" if ok else "FAIL: re-run sync_voiceover.py and build_timeline.py --alignment, then re-render")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
