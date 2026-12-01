#!/usr/bin/env python3
"""Write a finished reel into its Databro delivery folder, the same way every time:

  <dest>/video/<slug>.mp4, captions.srt                     (copied from out/reel.mp4; captioned only by default)
  <dest>/video/<slug>-nocc.mp4                              (only with --with-nocc, from out/reel-nocc.mp4)
  <dest>/video/<NAME>.mp4                                   (each --extra-video NAME=out/file.mp4, e.g. an A/B variant)
  <dest>/cover.png                                           (copied from out/cover.png)
  <dest>/caption.txt          header + your caption body + hashtags + verified sources
  <dest>/voiceover-script.md  takes, VO start times, transcript and caption times per scene
  <dest>/reels-script.txt     scene breakdown with timings, visuals and captions
  <dest>/content-spec.json    machine-readable spec, including coverType for the cover rotation

  python scripts/write_deliverables.py --dest "<OneDrive>/03. Databro/Contents/Instagram/Reels/[YYMMDD] Judul" \\
      --idea <content-idea.json> --caption <caption-body.txt> --slug databro-<topic> \\
      --cover-type scene|board --hashtags "#datascience #databro ..." [--status "Review"] [--built-with "<model id>"]

Inputs: src/data/{script,timeline,alignment}.json, vo/takes.json (from prepare_takes.py), out/ renders.
The caption body is plain text you write: hook as the first line, story, data note, CTA.
Fails (exit 1) when a required render is missing or any written file contains an em or en dash.
"""
import argparse
import json
import os
import re
import shutil
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def load(rel):
    path = os.path.join(ROOT, rel)
    if not os.path.isfile(path):
        sys.exit(f"error: {rel} not found")
    return json.load(open(path, encoding="utf-8"))


def ts(sec, srt=False):
    m, s = divmod(max(0.0, sec), 60)
    if srt:
        h, m = divmod(int(m), 60)
        ms = int(round((s % 1) * 1000))
        return f"{h:02d}:{m:02d}:{int(s):02d},{min(ms, 999):03d}"
    return f"{int(m):02d}:{s:05.2f}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dest", required=True, help="delivery folder, created if missing")
    ap.add_argument("--idea", required=True, help="the approved content-idea JSON (title, subtitle, script, cover, evidenceSources)")
    ap.add_argument("--caption", required=True, help="plain-text caption body you wrote")
    ap.add_argument("--slug", required=True, help="file name stem for the videos, for example databro-gate-kai-face-recognition")
    ap.add_argument("--cover-type", required=True, choices=("scene", "board"), help="cover option used (rotation)")
    ap.add_argument("--hashtags", required=True)
    ap.add_argument("--status", default="Review")
    ap.add_argument("--built-with", default="", help="model id(s) that built the reel, for the record")
    ap.add_argument("--with-nocc", action="store_true", help="also deliver the no-caption render out/reel-nocc.mp4 (the creator only needs the captioned video by default)")
    ap.add_argument("--extra-video", action="append", default=[], metavar="NAME=out/file.mp4",
                    help="another captioned variant to deliver as video/NAME.mp4 (A/B tests); repeatable")
    a = ap.parse_args()

    sc, tl, idea = load("src/data/script.json"), load("src/data/timeline.json"), json.load(open(a.idea, encoding="utf-8"))
    if tl.get("source") != "alignment":
        sys.exit("error: timeline.json is an estimate; run sync_voiceover.py and build_timeline.py --alignment first")
    al, takes = load("src/data/alignment.json"), load("vo/takes.json")["scenes"]
    renders = {"reel.mp4": f"{a.slug}.mp4", "reel-nocc.mp4": f"{a.slug}-nocc.mp4", "cover.png": None}
    if not a.with_nocc:
        renders.pop("reel-nocc.mp4")
    extras = dict(x.split("=", 1) for x in a.extra_video)
    for name, src in extras.items():
        if not os.path.isfile(os.path.join(ROOT, src)):
            sys.exit(f"error: {src} missing (extra video {name})")
    lufs = al.get("lufs", -16)
    for f in renders:
        if not os.path.isfile(os.path.join(ROOT, "out", f)):
            sys.exit(f"error: out/{f} missing; run npm run render (and render:nocc with --with-nocc) and npm run cover")
    if len(takes) != len(sc["scenes"]):
        sys.exit(f"error: {len(takes)} takes for {len(sc['scenes'])} scenes")
    fps, total = tl["fps"], tl["totalFrames"] / tl["fps"]
    date = idea.get("date", "")
    title = idea["title"]
    body = open(a.caption, encoding="utf-8").read().strip()

    os.makedirs(os.path.join(a.dest, "video"), exist_ok=True)
    for f, name in renders.items():
        shutil.copy2(os.path.join(ROOT, "out", f), os.path.join(a.dest, "video", name) if name else os.path.join(a.dest, f))
    for name, src in extras.items():
        shutil.copy2(os.path.join(ROOT, src), os.path.join(a.dest, "video", f"{name}.mp4"))

    with open(os.path.join(a.dest, "video", "captions.srt"), "w", encoding="utf-8") as f:
        for i, c in enumerate(tl["captions"], 1):
            f.write(f"{i}\n{ts(c['startFrame'] / fps, True)} --> {ts(c['endFrame'] / fps, True)}\n{c['text']}\n\n")

    vo = [f"# Voiceover: (Video) {title} (rekaman final)", "",
          f"- **Durasi video**: {total:.1f} detik ({tl['totalFrames']} frame @ {fps} fps), 9:16",
          f"- **Audio**: rekaman voiceover, dipercepat {al['speed']}x (pitch tetap, atempo), dinormalisasi ke {lufs:g} LUFS, tanpa BGM, SFX halus di bawahnya.",
          "- **Edit audio**: hening di awal/akhir tiap take dipotong; jeda lebih dari 0.9 detik dipendekkan jadi 0.6 detik.",
          "- **Captions**: mengikuti kata yang benar-benar diucapkan, timing dari forced alignment di rekaman.", "",
          "| Scene | File rekaman | Mulai VO | Durasi klip (setelah speed) |", "|---|---|---|---|"]
    for i, (s, t) in enumerate(zip(sc["scenes"], tl["scenes"])):
        vo.append(f"| {i + 1}. {s['label']} | `{takes[i]['take']}` | `{ts(t['voFrom'] / fps)}` | {al['scenes'][s['id']]['speechSeconds']:.1f} s |")
    vo += ["", "## Transkrip per scene (sesuai rekaman)", ""]
    ci = 0
    for i, s in enumerate(sc["scenes"]):
        vo += [f"### Scene {i + 1}: {s['label']}", "", f"> {s['vo']}", "", "| Caption muncul | Teks |", "|---|---|"]
        for c in s["chunks"]:
            vo.append(f"| `{ts(tl['captions'][ci]['startFrame'] / fps)}` | {c['text']} |")
            ci += 1
        vo.append("")
    open(os.path.join(a.dest, "voiceover-script.md"), "w", encoding="utf-8").write("\n".join(vo))

    visuals = [b.get("visual", "") for b in idea.get("script", [])]
    rs = ["=" * 80, f"TITLE       : (Reels) {title}", "PLATFORM    : Instagram Reels / TikTok / YouTube Shorts (9:16 - 1080x1920 px)",
          f"DATE        : {date}", f"DURATION    : ~{total:.0f} Detik", f"VOICEOVER   : Rekaman kreator dipercepat {al['speed']}x (pitch tetap), sudah di-sync",
          f"CAPTIONS    : Burned in di Y=1480px (video/{a.slug}.mp4) + video/captions.srt", f"COVER       : cover.png (1080x1920), Ink & Fill {a.cover_type}",
          f"STATUS      : {a.status}", "=" * 80, "", "[SCENE BREAKDOWN & STORYBOARD]", ""]
    for i, (s, t) in enumerate(zip(sc["scenes"], tl["scenes"])):
        rs += [f"SCENE {i + 1} ({ts(t['from'] / fps)} - {ts((t['from'] + t['durationInFrames']) / fps)}) | {s['label'].upper()}",
               f"- Transisi masuk: {s['transitionIn']}", f"- Visual Stage: {visuals[i] if i < len(visuals) else ''}",
               f"- Voiceover (mulai {ts(t['voFrom'] / fps)}):", f'  "{s["vo"]}"', "- Closed Captions (Locked Y=1480px):",
               "  " + " -> ".join(f'"{c["text"]}"' for c in s["chunks"]), "", "---", ""]
    open(os.path.join(a.dest, "reels-script.txt"), "w", encoding="utf-8").write("\n".join(rs))

    sources = "\n".join(f"- {s['title']} ({s['url']})" for s in idea.get("evidenceSources", []))
    cap = (f"{'=' * 80}\nTITLE       : (Video) {title}\nPLATFORM    : Instagram Reels / TikTok / YouTube Shorts (9:16)\nDATE        : {date}\n"
           f"VIDEO       : {a.slug}.mp4 (1080x1920, {fps} fps, {total:.1f} s, CC burned in, voiceover {al['speed']}x included)\n"
           + "".join(f"VARIANT     : {n}.mp4 (same voiceover, captions and length)\n" for n in extras) +
           f"STATUS      : {a.status}\n{'=' * 80}\n\n[CAPTION TEXT]\n{body}\n\n---\n[HASHTAGS]\n{a.hashtags}\n\n---\n[VERIFIED SOURCES]\n{sources}\n")
    open(os.path.join(a.dest, "caption.txt"), "w", encoding="utf-8").write(cap)

    cover = idea.get("cover", {})
    spec = {"title": f"(Video) {title}", "subtitle": idea.get("subtitle", ""), "platform": "Instagram", "postType": "Reels",
            "aspectRatio": "9:16", "resolution": {"width": 1080, "height": 1920}, "fps": fps, "durationFrames": tl["totalFrames"],
            "durationSeconds": round(total, 2), "date": date, "status": a.status, "timingSource": tl["source"], "visualStyle": "ink-fill",
            "coverType": a.cover_type,
            "audio": {"voiceover": f"creator recording, sped up {al['speed']}x with pitch kept, {lufs:g} LUFS, synced", "bgm": "none", "sfx": "quiet brand SFX"},
            "captions": {"burnedIn": True, "y": 1480, "srt": "video/captions.srt", "timingBasis": "forced-aligned to the recording"},
            "cover": {"file": "cover.png", "size": "1080x1920", "coverType": a.cover_type, **{k: cover[k] for k in ("tag", "topic", "titleLines", "subline") if k in cover}},
            "files": {"video": f"video/{a.slug}.mp4", **({} if not a.with_nocc else {"videoNoCaptions": f"video/{a.slug}-nocc.mp4"}),
                      **({"variants": {n: f"video/{n}.mp4" for n in extras}} if extras else {}),
                      "voiceoverTakes": [f"voiceover/{t['take']}" for t in takes]},
            "builtWith": a.built_with}
    json.dump(spec, open(os.path.join(a.dest, "content-spec.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    bad = [n for n in ("caption.txt", "voiceover-script.md", "reels-script.txt", "content-spec.json", "video/captions.srt")
           if re.search("[–—]", open(os.path.join(a.dest, n), encoding="utf-8").read())]
    print(json.dumps({"dest": os.path.abspath(a.dest), "durationSeconds": round(total, 2), "dashViolations": bad}, ensure_ascii=False, indent=1))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
