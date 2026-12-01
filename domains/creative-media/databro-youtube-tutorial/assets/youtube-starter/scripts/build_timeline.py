#!/usr/bin/env python3
"""Build src/data/timeline.json (scene frames, reveal cues, caption cues) from src/data/script.json.

Without --alignment the timing is an estimate: Part 1's real recordings ran at 7.5 syllables per second
after the 1.1x speed-up, pauses included. With --alignment (written by the voiceover sync step) the
scene lengths, voiceover clips and caption starts come from the real recording.

  python scripts/build_timeline.py [--alignment src/data/alignment.json]
"""
import argparse
import json
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from indo_text import syllables  # noqa: E402

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FPS = 30
HEAD, TAIL, TRANS, OUTRO = 12, 14, 12, 24
SYL_PER_SEC = 6.9          # 7.5 measured at 1.2x (Part 1), scaled to the 1.1x default; pauses included
COMMA_W, STOP_W = 1.5, 3.0  # pause weight in syllables after a chunk ending in , or .!?


def estimate(scene):
    weights = []
    for c in scene["chunks"]:
        w = syllables(c["text"])
        t = c["text"].rstrip()
        w += COMMA_W if t.endswith(",") else STOP_W if t[-1] in ".!?" else 0
        weights.append(w)
    speech = sum(syllables(c["text"]) for c in scene["chunks"]) / SYL_PER_SEC
    total_w = sum(weights)
    starts, acc = [], 0.0
    for w in weights:
        starts.append(acc / total_w * speech)
        acc += w
    return {"speechSeconds": speech, "chunkStarts": starts, "clip": None}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--alignment")
    args = ap.parse_args()
    script = json.load(open(os.path.join(ROOT, "src/data/script.json"), encoding="utf-8"))
    align = json.load(open(args.alignment, encoding="utf-8"))["scenes"] if args.alignment else {}

    scenes, captions, start = [], [], 0
    n = len(script["scenes"])
    for i, sc in enumerate(script["scenes"]):
        a = align.get(sc["id"]) or estimate(sc)
        vo_frames = math.ceil(a["speechSeconds"] * FPS)
        dur = HEAD + vo_frames + TAIL + (OUTRO if i == n - 1 else 0)
        cue_starts = [HEAD + round(s * FPS) for s in a["chunkStarts"]]
        cues = {c["key"]: f for c, f in zip(sc["chunks"], cue_starts) if c.get("key")}
        scenes.append({"id": sc["id"], "from": start, "durationInFrames": dur, "voFrom": start + HEAD,
                       "voFrames": vo_frames, "clip": a.get("clip"), "transitionIn": sc["transitionIn"],
                       "cues": cues})
        for j, (c, f) in enumerate(zip(sc["chunks"], cue_starts)):
            end = cue_starts[j + 1] if j + 1 < len(cue_starts) else HEAD + vo_frames + 6
            captions.append({"text": c["text"], "startFrame": start + f, "endFrame": start + end})
        start += dur - TRANS
    total = start + TRANS
    out = {"fps": FPS, "transitionFrames": TRANS, "totalFrames": total,
           "source": "alignment" if args.alignment else "estimate", "scenes": scenes, "captions": captions}
    json.dump(out, open(os.path.join(ROOT, "src/data/timeline.json"), "w", encoding="utf-8"), indent=1)
    print(f"{out['source']}: {total} frames = {total / FPS:.1f} s")
    for s in scenes:
        print(f"  {s['id']:<22} from {s['from']/FPS:6.2f}s  dur {s['durationInFrames']/FPS:5.2f}s  cues {s['cues']}")


if __name__ == "__main__":
    main()
