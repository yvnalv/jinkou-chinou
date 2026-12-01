#!/usr/bin/env python3
"""Write a finished Databro YouTube tutorial into its delivery folder, the same way every time:

  <dest>/video/<slug>.mp4       (from out/tutorial.mp4, captions burned in)
  <dest>/video/captions.srt     (upload to YouTube as the Indonesian subtitle track)
  <dest>/thumbnail.png          (from out/thumbnail.png, 1280x720)
  <dest>/description.txt        title, your description body, chapters (from script.json "chapter"), sources, hashtags
  <dest>/content-spec.json      machine-readable spec

  python scripts/write_youtube_deliverables.py --dest "<OneDrive>/03. Databro/Contents/YouTube/[YYMMDD] Judul" \\
      --title "..." --body <description-body.txt> --slug databro-<topic> --hashtags "#databro #python #jupyter" \\
      [--sources <sources.txt>] [--status Review] [--built-with "<model id>"]

Chapters: every segment in src/data/script.json with a "chapter" field starts a chapter at its first frame.
YouTube needs the first chapter at 0:00, at least 3 chapters, and each at least 10 s; problems are listed
under "chapterWarnings". Exit 1 when a render is missing or a written file contains an em or en dash.
"""
import argparse
import json
import os
import re
import shutil
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
END_HOLD_SECONDS = 12  # matches END_HOLD in src/Tutorial.tsx


def load(rel):
    path = os.path.join(ROOT, rel)
    if not os.path.isfile(path):
        sys.exit(f"error: {rel} not found")
    return json.load(open(path, encoding="utf-8"))


def stamp(sec, srt=False):
    sec = max(0.0, sec)
    h, rem = divmod(int(sec), 3600)
    m, s = divmod(rem, 60)
    if srt:
        return f"{h:02d}:{m:02d}:{s:02d},{int(round((sec % 1) * 1000)):03d}"
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m:02d}:{s:02d}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dest", required=True)
    ap.add_argument("--title", required=True)
    ap.add_argument("--body", required=True, help="plain-text description body you wrote (hook line first)")
    ap.add_argument("--slug", required=True)
    ap.add_argument("--hashtags", required=True, help="YouTube shows the first three above the title")
    ap.add_argument("--sources", help="optional text file, one source per line")
    ap.add_argument("--status", default="Review")
    ap.add_argument("--built-with", default="")
    a = ap.parse_args()

    sc, tl = load("src/data/script.json"), load("src/data/timeline.json")
    fps = tl["fps"]
    for f in ("tutorial.mp4", "thumbnail.png"):
        if not os.path.isfile(os.path.join(ROOT, "out", f)):
            sys.exit(f"error: out/{f} missing; run npm run render and npm run thumbnail")
    total = tl["totalFrames"] / fps + END_HOLD_SECONDS

    chapters = []
    for s, t in zip(sc["scenes"], tl["scenes"]):
        if s.get("chapter"):
            chapters.append((t["from"] / fps, s["chapter"]))
    warn = []
    if not chapters or chapters[0][0] > 0.5:
        warn.append("the first chapter must start at 0:00 (give the first segment a 'chapter')")
    if len(chapters) < 3:
        warn.append(f"{len(chapters)} chapters; YouTube needs at least 3")
    ends = [c[0] for c in chapters[1:]] + [total]
    for (start, name), end in zip(chapters, ends):
        if end - start < 10:
            warn.append(f"chapter '{name}' is {end - start:.1f} s; YouTube needs at least 10 s")

    os.makedirs(os.path.join(a.dest, "video"), exist_ok=True)
    shutil.copy2(os.path.join(ROOT, "out", "tutorial.mp4"), os.path.join(a.dest, "video", f"{a.slug}.mp4"))
    shutil.copy2(os.path.join(ROOT, "out", "thumbnail.png"), os.path.join(a.dest, "thumbnail.png"))
    with open(os.path.join(a.dest, "video", "captions.srt"), "w", encoding="utf-8") as f:
        for i, c in enumerate(tl["captions"], 1):
            f.write(f"{i}\n{stamp(c['startFrame'] / fps, True)} --> {stamp(c['endFrame'] / fps, True)}\n{c['text']}\n\n")

    body = open(a.body, encoding="utf-8").read().strip()
    sources = open(a.sources, encoding="utf-8").read().strip() if a.sources else ""
    lines = [a.title, "", body, "", "Chapters:"] + [f"{stamp(t, False)} {name}" for t, name in chapters]
    if sources:
        lines += ["", "Sumber:", sources]
    lines += ["", a.hashtags]
    open(os.path.join(a.dest, "description.txt"), "w", encoding="utf-8").write("\n".join(lines) + "\n")

    spec = {"title": a.title, "platform": "YouTube", "postType": "Video", "aspectRatio": "16:9",
            "resolution": {"width": 1920, "height": 1080}, "fps": fps, "durationSeconds": round(total, 2),
            "status": a.status, "timingSource": tl.get("source"), "visualStyle": "ink-fill",
            "chapters": [{"start": stamp(t), "title": n} for t, n in chapters],
            "files": {"video": f"video/{a.slug}.mp4", "captions": "video/captions.srt", "thumbnail": "thumbnail.png", "description": "description.txt"},
            "builtWith": a.built_with}
    json.dump(spec, open(os.path.join(a.dest, "content-spec.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    bad = [n for n in ("description.txt", "content-spec.json", "video/captions.srt")
           if re.search("[–—]", open(os.path.join(a.dest, n), encoding="utf-8").read())]
    print(json.dumps({"dest": os.path.abspath(a.dest), "durationSeconds": round(total, 2), "chapters": len(chapters),
                      "chapterWarnings": warn, "dashViolations": bad}, ensure_ascii=False, indent=1))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
