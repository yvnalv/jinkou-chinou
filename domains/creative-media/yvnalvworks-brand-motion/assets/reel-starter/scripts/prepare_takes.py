#!/usr/bin/env python3
"""Turn the creator's recorded takes (one per scene, any audio format) into vo/raw/s<N>.wav (16 kHz,
for transcription and alignment) and vo/raw/s<N>-48k.wav (48 kHz, for the final audio).

Takes are ordered by the number in the file name ("Gang Haji Nasim.m4a" = 0, "... 2.m4a" = 2, ...),
so a recorder's auto-numbering keeps scene order even with gaps. Near-silent takes (peak below
-40 dBFS) are false starts and are skipped. Pass --order to set the files explicitly instead.

  python scripts/prepare_takes.py "<voiceover folder>" [--order a.m4a b.m4a ...] [--ffmpeg PATH]

Writes vo/takes.json and prints it: [{"scene": "s1", "take": "...", "seconds": 5.35, "peakDbfs": -6.1}, ...] plus skipped takes.
Exits 2 when the number of takes differs from the scenes in src/data/reel.json.
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from media import ROOT, find_ffmpeg, run_ffmpeg, wav_peak_dbfs, wav_seconds  # noqa: E402

AUDIO = (".m4a", ".mp3", ".wav", ".aac", ".ogg", ".flac", ".opus", ".webm")
SILENT_DBFS = -40.0


def take_number(name):
    nums = re.findall(r"(\d+)", os.path.splitext(name)[0])
    return int(nums[-1]) if nums else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("takes_dir", help="folder with the recorded takes")
    ap.add_argument("--order", nargs="+", help="explicit take file names in scene order")
    ap.add_argument("--out", default=os.path.join(ROOT, "vo", "raw"), help="output folder (default vo/raw)")
    ap.add_argument("--ffmpeg", help="path to ffmpeg (default: Remotion's bundled ffmpeg, then PATH)")
    a = ap.parse_args()

    if not os.path.isdir(a.takes_dir):
        sys.exit(f"error: {a.takes_dir} is not a folder")
    files = a.order or sorted((f for f in os.listdir(a.takes_dir) if f.lower().endswith(AUDIO)), key=lambda f: (take_number(f), f))
    if not files:
        sys.exit(f"error: no audio takes in {a.takes_dir}")
    ffmpeg = find_ffmpeg(a.ffmpeg)
    os.makedirs(a.out, exist_ok=True)
    for old in os.listdir(a.out):  # stale takes (and denoise.py's .orig copies) from an earlier run would be reused
        if re.fullmatch(r"s\d+(-48k)?(\.orig)?\.wav", old):
            os.remove(os.path.join(a.out, old))
    tmp = os.path.join(a.out, "_probe.wav")
    scenes, skipped = [], []
    for f in files:
        src = os.path.join(a.takes_dir, f)
        if not os.path.isfile(src):
            sys.exit(f"error: {src} not found")
        run_ffmpeg(ffmpeg, "-i", src, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", tmp)
        peak = wav_peak_dbfs(tmp)
        if peak < SILENT_DBFS:
            skipped.append({"take": f, "peakDbfs": round(peak, 1), "reason": "near-silent (false start)"})
            continue
        n = len(scenes) + 1
        os.replace(tmp, os.path.join(a.out, f"s{n}.wav"))
        run_ffmpeg(ffmpeg, "-i", src, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", os.path.join(a.out, f"s{n}-48k.wav"))
        scenes.append({"scene": f"s{n}", "take": f, "seconds": round(wav_seconds(os.path.join(a.out, f"s{n}.wav")), 2), "peakDbfs": round(peak, 1)})
    if os.path.exists(tmp):
        os.remove(tmp)
    result = {"scenes": scenes, "skipped": skipped, "out": os.path.abspath(a.out)}
    with open(os.path.join(a.out, "..", "takes.json"), "w", encoding="utf-8") as f:  # read by write_deliverables.py
        json.dump(result, f, ensure_ascii=False, indent=1)
    print(json.dumps(result, ensure_ascii=False, indent=1))
    reel = os.path.join(ROOT, "src", "data", "reel.json")
    if os.path.isfile(reel):
        n = len(json.load(open(reel, encoding="utf-8"))["scenes"])
        if n != len(scenes):
            print(f"warning: {len(scenes)} takes for {n} scenes in src/data/reel.json; drop extra files (old renders, "
                  "retakes) or pass --order with one take per scene", file=sys.stderr)
            sys.exit(2)


if __name__ == "__main__":
    main()
