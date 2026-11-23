#!/usr/bin/env python3
"""Databro copy lint: the brand rules any model must pass before delivering, checked the same way
everywhere. Scans files or folders (tsx, ts, json, md, txt, srt) and reports:

  errors    em dash or en dash; banned pronouns lo / lu / loe / gue (import lines such as
            `react-icons/lu` are ignored)
  warnings  caption chunks over 4 words in a reel script.json (Databro captions are 2 to 4 words)

  python <skill-dir>/scripts/check_text.py <path> [<path> ...]

Prints JSON {"errors": [...], "warnings": [...], "files": N}; exit code 1 when there are errors.
Standard library only.
"""
import argparse
import json
import os
import re
import sys

EXTS = (".tsx", ".ts", ".json", ".md", ".txt", ".srt")
SKIP_DIRS = {"node_modules", "out", ".git", "__pycache__", "dist", "build"}
DASH = re.compile("[–—]")
PRONOUN = re.compile(r"(?<![\w/])(lo|lu|loe|gue)(?![\w/])", re.IGNORECASE)
IMPORT = re.compile(r"^\s*(import|export)\b.*\bfrom\b|^\s*import\s")


def files_in(paths):
    for p in paths:
        if os.path.isfile(p):
            yield p
        elif os.path.isdir(p):
            for root, dirs, names in os.walk(p):
                dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
                for n in names:
                    if n.endswith(EXTS):
                        yield os.path.join(root, n)
        else:
            sys.exit(f"error: {p} not found")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("paths", nargs="+", help="files or folders to scan")
    a = ap.parse_args()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    errors, warnings, n = [], [], 0
    for path in files_in(a.paths):
        n += 1
        try:
            lines = open(path, encoding="utf-8").read().splitlines()
        except UnicodeDecodeError:
            continue
        for i, line in enumerate(lines, 1):
            if DASH.search(line):
                errors.append({"file": path, "line": i, "rule": "no em/en dash", "text": line.strip()[:120]})
            if not IMPORT.search(line):
                m = PRONOUN.search(line)
                if m:
                    errors.append({"file": path, "line": i, "rule": f"banned pronoun '{m.group(0)}' (use kamu/kita)", "text": line.strip()[:120]})
        if os.path.basename(path) == "script.json":
            try:
                data = json.load(open(path, encoding="utf-8"))
            except ValueError:
                continue
            for sc in data.get("scenes", []) if isinstance(data, dict) else []:
                for c in sc.get("chunks", []):
                    words = len(c.get("text", "").split())
                    if words > 4:
                        warnings.append({"file": path, "scene": sc.get("id"), "rule": f"caption chunk has {words} words (aim 2 to 4)", "text": c["text"]})
    print(json.dumps({"errors": errors, "warnings": warnings, "files": n}, ensure_ascii=False, indent=1))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
