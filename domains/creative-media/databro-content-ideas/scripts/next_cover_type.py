#!/usr/bin/env python3
"""Decide the cover option for the next Databro carousel or reel (the A/B rotation), the same way for
every model: find the newest delivered post that records "coverType" in its content-spec.json and
return the other option.

  python <skill-dir>/scripts/next_cover_type.py "<OneDrive>/03. Databro/Contents/Instagram"

Scans <root>/Feed/*/content-spec.json and <root>/Reels/*/content-spec.json (any depth-one subfolder of
<root> works). Posts are ordered by the [YYMMDD] prefix of their folder name, then by file time.
Prints JSON {"next": "scene"|"board", "latest": {...}}; "next" is "scene" when no post records a
coverType yet. Standard library only; reads files, never writes.
"""
import argparse
import glob
import json
import os
import re
import sys

OPTIONS = ("scene", "board")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("root", nargs="?", default=os.environ.get("DATABRO_CONTENT_ROOT"),
                    help="the Instagram content folder holding Feed/ and Reels/ (default $DATABRO_CONTENT_ROOT)")
    a = ap.parse_args()
    if not a.root or not os.path.isdir(a.root):
        sys.exit("error: pass the Instagram content folder (with Feed/ and Reels/) or set DATABRO_CONTENT_ROOT")
    found = []
    for spec in glob.glob(os.path.join(a.root, "*", "*", "content-spec.json")):
        try:
            data = json.load(open(spec, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        ctype = str(data.get("coverType") or data.get("cover", {}).get("coverType", "")).lower()
        if ctype not in OPTIONS:
            continue
        folder = os.path.basename(os.path.dirname(spec))
        m = re.match(r"\[(\d{6})\]", folder)
        found.append({"date": m.group(1) if m else "000000", "mtime": os.path.getmtime(spec), "folder": folder,
                      "section": os.path.basename(os.path.dirname(os.path.dirname(spec))), "coverType": ctype})
    if not found:
        print(json.dumps({"next": "scene", "latest": None, "note": "no content-spec.json with coverType found"}, indent=1))
        return
    latest = max(found, key=lambda f: (f["date"], f["mtime"]))
    nxt = OPTIONS[1 - OPTIONS.index(latest["coverType"])]
    latest.pop("mtime")
    print(json.dumps({"next": nxt, "latest": latest, "postsWithCoverType": len(found)}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
