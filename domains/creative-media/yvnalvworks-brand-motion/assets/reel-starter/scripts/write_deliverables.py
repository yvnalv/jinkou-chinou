#!/usr/bin/env python3
"""Write a finished reel into its yvnalvworks OneDrive folder the same way every time.

The folder already holds what /yvnalvworks-content-ideas wrote (reel.json, scripts, caption.txt, cover-spec.json)
and the cover (reel-cover.png from render_carousel.py). This adds:

  <dest>/<slug>-captions.mp4            from out/reel-captions.mp4 (version A; the captioned render is the deliverable)
  <dest>/<NAME>.mp4                     each --extra-video NAME=out/file.mp4 (e.g. <slug>-b-flow=out/reel-b.mp4)
  <dest>/<slug>-clean.mp4               only with --with-clean (no burned-in captions, for CapCut)
  <dest>/captions.json, captions.srt    the captions aligned to the real voice
  <dest>/voiceover/voiceover-final-<speed>x.wav   the synced voice (from public/voiceover.wav)
  <dest>/reel.json                      its "video" block updated: renders, takes, speed, loudness, aligned captions

  python scripts/write_deliverables.py --dest "<OneDrive>/04. yvnalvworks/Contents/Instagram/[MM. Month YYYY]/Reels/[YYMMDD] Title" \\
      --slug <topic> [--extra-video NAME=out/reel-b.mp4] [--with-clean]

Fails (exit 1) when a required file is missing or a written text file contains an em or en dash.
"""
import argparse
import json
import os
import shutil
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def srt_ts(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def need(rel):
    p = os.path.join(ROOT, rel)
    if not os.path.isfile(p):
        sys.exit(f"error: {rel} not found")
    return p


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dest", required=True, help="the reel's OneDrive folder (holds reel.json)")
    ap.add_argument("--slug", required=True, help="file stem, e.g. genai-roadmap")
    ap.add_argument("--extra-video", action="append", default=[], metavar="NAME=out/file.mp4", help="another captioned variant (A/B); repeatable")
    ap.add_argument("--with-clean", action="store_true", help="also deliver out/reel-clean.mp4 (only when Yovan asks)")
    a = ap.parse_args()
    os.makedirs(a.dest, exist_ok=True)

    renders = []

    def deliver(src_rel, name):
        dst = os.path.join(a.dest, name)
        shutil.copyfile(need(src_rel) if not os.path.isabs(src_rel) else src_rel, dst)
        renders.append(name)

    deliver("out/reel-captions.mp4", f"{a.slug}-captions.mp4")
    for item in a.extra_video:
        name, _, src = item.partition("=")
        if not name or not src:
            sys.exit(f"error: --extra-video wants NAME=path, got {item!r}")
        deliver(src, f"{name}.mp4")
    if a.with_clean:
        deliver("out/reel-clean.mp4", f"{a.slug}-clean.mp4")

    caps = json.load(open(need("src/data/captions.json"), encoding="utf-8"))
    align_path = os.path.join(ROOT, "src/data/alignment.json")
    align = json.load(open(align_path, encoding="utf-8")) if os.path.isfile(align_path) else None
    written = []
    with open(os.path.join(a.dest, "captions.json"), "w", encoding="utf-8") as f:
        f.write("[\n" + ",\n".join("  " + json.dumps(c, ensure_ascii=False) for c in caps) + "\n]\n")
    with open(os.path.join(a.dest, "captions.srt"), "w", encoding="utf-8") as f:
        f.write("".join(f"{c['id']}\n{srt_ts(c['start'])} --> {srt_ts(c['end'])}\n{c['text']}\n\n" for c in caps))
    written += ["captions.json", "captions.srt"]

    voice = None
    if align:
        os.makedirs(os.path.join(a.dest, "voiceover"), exist_ok=True)
        voice = f"voiceover/voiceover-final-{align['speed']}x.wav"
        shutil.copyfile(need("public/voiceover.wav"), os.path.join(a.dest, voice))

    reel_path = os.path.join(a.dest, "reel.json")
    if os.path.isfile(reel_path):
        reel = json.load(open(reel_path, encoding="utf-8"))
        takes_path = os.path.join(ROOT, "vo/takes.json")
        takes = [t["take"] for t in json.load(open(takes_path, encoding="utf-8"))["scenes"]] if os.path.isfile(takes_path) else []
        video = reel.get("video", {})
        video.update({"remotionProject": os.path.abspath(ROOT).replace("\\", "/"), "renders": renders,
                      "durationSeconds": round(caps[-1]["end"] + 2.2, 1)})
        if align:
            video["voiceover"] = {"takes": takes, "speed": align["speed"], "loudnessLufs": align["lufs"], "denoised": True,
                                  "final": voice, "captionsAligned": True, "alignment": "MMS forced alignment, per take"}
        reel["video"] = video
        with open(reel_path, "w", encoding="utf-8") as f:
            f.write(json.dumps(reel, indent=2, ensure_ascii=False) + "\n")
        written.append("reel.json")

    bad = [n for n in written if any(ch in open(os.path.join(a.dest, n), encoding="utf-8").read() for ch in "\u2014\u2013")]
    if bad:
        sys.exit(f"error: em or en dash in {bad}")
    print(json.dumps({"dest": a.dest, "videos": renders, "written": written, "voice": voice}, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
