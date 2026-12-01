#!/usr/bin/env python3
"""Lay the scenes of src/data/reel.json end to end and write the reel's timing.

  src/data/captions.json  [{id, start, end, text}] in seconds, read by src/timing.ts (at(id), until(id))
  src/data/scenes.json    [{id, name, beat, start, end, voStart, voEnd, clip, words: [{w, start, end}]}]
                          in seconds, read by sceneStart(n), sceneEnd(n) and wordAt(n, word) in src/timing.ts
  public/voiceover.wav    with --alignment: the synced scene clips placed at their voStart (48 kHz mono)
  src/voiceover.ts        VOICEOVER_FILE = 'voiceover.wav' with --alignment, null without

Without --alignment the timing is an estimate from the script: `wpm` (recording pace, default 140) sped
up `voSpeed` (default 1.1), at least 1 s per cue, plus a short pause at each sentence end. With
--alignment (written by sync_voiceover.py) the scene lengths and every caption come from the real voice.

  python scripts/build_timeline.py [--alignment src/data/alignment.json]
Standard library only.
"""
import argparse
import json
import os
import sys
import wave

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FIRST_HEAD = 0.10  # the hook speaks almost at once (the hook visual is on screen from frame 0)
HEAD, TAIL = 0.20, 0.30  # breath before and after each later scene's voice
OUTRO = 2.2  # end card hold after the last word (matches TOTAL_FRAMES in src/timing.ts)
MIN_CUE, SENTENCE_PAUSE = 1.0, 0.3
SR = 48000


def estimate(scene, wpm, speed):
    spw = 60 / wpm / speed
    t, cues = 0.0, []
    for text, end_sentence in scene["cues"]:
        dur = max(MIN_CUE, len(text.split()) * spw)
        cues.append({"start": round(t, 3), "end": round(t + dur, 3)})
        t += dur + (SENTENCE_PAUSE if end_sentence else 0)
    return {"speechSeconds": cues[-1]["end"], "cues": cues, "words": [], "clip": None}


def write_voiceover(scenes, total, path):
    """Place every scene clip at its voStart in one silent 48 kHz mono track (no ffmpeg needed)."""
    buf = bytearray(int(total * SR) * 2)
    for sc in scenes:
        clip = os.path.join(ROOT, "public", sc["clip"])
        with wave.open(clip) as w:
            if w.getframerate() != SR or w.getnchannels() != 1 or w.getsampwidth() != 2:
                sys.exit(f"error: {clip} must be 48 kHz mono 16-bit (sync_voiceover.py writes it that way)")
            data = w.readframes(w.getnframes())
        at = int(round(sc["voStart"] * SR)) * 2
        end = min(len(buf), at + len(data))
        buf[at:end] = data[: end - at]
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(buf))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--alignment", help="src/data/alignment.json from sync_voiceover.py")
    a = ap.parse_args()
    reel = json.load(open(os.path.join(ROOT, "src/data/reel.json"), encoding="utf-8"))
    align = json.load(open(a.alignment, encoding="utf-8"))["scenes"] if a.alignment else {}
    wpm, speed = reel.get("wpm", 140), reel.get("voSpeed", 1.1)

    scenes, captions, t = [], [], 0.0
    for i, sc in enumerate(reel["scenes"], 1):
        sid = f"s{i}"
        if a.alignment and sid not in align:
            sys.exit(f"error: {sid} is not in {a.alignment}; re-run sync_voiceover.py")
        al = align.get(sid) or estimate(sc, wpm, speed)
        if len(al["cues"]) != len(sc["cues"]):
            sys.exit(f"error: {sid} has {len(sc['cues'])} cues in reel.json but {len(al['cues'])} in the alignment; re-run sync_voiceover.py")
        head = FIRST_HEAD if i == 1 else HEAD
        vo0 = t + head
        vo1 = vo0 + al["speechSeconds"]
        end = vo1 + TAIL
        for (text, _), c in zip(sc["cues"], al["cues"]):
            captions.append({"id": len(captions) + 1, "start": round(vo0 + c["start"], 3), "end": round(vo0 + c["end"], 3), "text": text})
        scenes.append({"id": sid, "name": sc.get("name", sid), "beat": sc.get("beat", ""), "start": round(t, 3), "end": round(end, 3),
                       "voStart": round(vo0, 3), "voEnd": round(vo1, 3), "clip": al.get("clip"),
                       "words": [{"w": w["w"], "start": round(vo0 + w["start"], 3), "end": round(vo0 + w["end"], 3)} for w in al.get("words", [])]})
        t = end
    total = captions[-1]["end"] + OUTRO

    data = os.path.join(ROOT, "src/data")
    with open(os.path.join(data, "captions.json"), "w", encoding="utf-8") as f:
        f.write("[\n" + ",\n".join("  " + json.dumps(c, ensure_ascii=False) for c in captions) + "\n]\n")
    json.dump(scenes, open(os.path.join(data, "scenes.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    vo_file = None
    if a.alignment:
        write_voiceover(scenes, total, os.path.join(ROOT, "public", "voiceover.wav"))
        vo_file = "voiceover.wav"
    with open(os.path.join(ROOT, "src/voiceover.ts"), "w", encoding="utf-8") as f:
        f.write("// Written by scripts/build_timeline.py: 'voiceover.wav' once the takes are synced (--alignment), null while\n"
                "// the timing is an estimate (the reel renders silent).\n"
                f"export const VOICEOVER_FILE: string | null = {json.dumps(vo_file)};\n")

    print(f"{'alignment' if a.alignment else 'estimate'}: {len(scenes)} scenes, {len(captions)} captions, {total:.1f} s"
          + (" -> public/voiceover.wav" if vo_file else " (silent until the voice is synced)"))
    for s in scenes:
        print(f"  {s['id']:<4} {s['name'][:22]:<22} {s['start']:6.2f}s -> {s['end']:6.2f}s  voice {s['voStart']:6.2f}s")


if __name__ == "__main__":
    main()
