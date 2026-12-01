#!/usr/bin/env python3
"""Transcribe each prepared take (vo/raw/s<N>.wav) with whisper.cpp, only to learn the words that were
actually spoken. Never time captions from this output: whisper swallows pauses. Correct the text by
hand (names, product terms, numbers as spoken), put it in src/data/script.json, then forced-align it
with sync_voiceover.py.

  python scripts/transcribe.py [--whisper <whisper.cpp binary>] [--model <ggml-small.bin>] [--lang en]
  (defaults: $YVNALVWORKS_WHISPER and $YVNALVWORKS_WHISPER_MODEL)

The binary is `main` / `main.exe` in older whisper.cpp builds and `whisper-cli` in newer ones.
Prints JSON: {"s1": "...", "s2": "...", ...}
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from media import ROOT  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--whisper", default=os.environ.get("YVNALVWORKS_WHISPER"), help="whisper.cpp binary (main, main.exe or whisper-cli); default $YVNALVWORKS_WHISPER")
    ap.add_argument("--model", default=os.environ.get("YVNALVWORKS_WHISPER_MODEL"), help="ggml model such as ggml-small.bin; default $YVNALVWORKS_WHISPER_MODEL")
    ap.add_argument("--lang", default="en", help="spoken language (default en)")
    ap.add_argument("--raw", default=os.path.join(ROOT, "vo", "raw"), help="folder with s<N>.wav (default vo/raw)")
    a = ap.parse_args()

    for p, what in ((a.whisper, "whisper binary"), (a.model, "whisper model")):
        if not p:
            sys.exit(f"error: no {what}; pass it or set YVNALVWORKS_WHISPER / YVNALVWORKS_WHISPER_MODEL (see references/voiceover-sync.md)")
        if not os.path.isfile(p):
            sys.exit(f"error: {what} not found at {p}")
    takes = sorted(glob.glob(os.path.join(a.raw, "s*.wav")), key=lambda p: int(re.findall(r"s(\d+)", os.path.basename(p))[0]))
    takes = [t for t in takes if re.fullmatch(r"s\d+\.wav", os.path.basename(t))]  # not -48k or .orig copies
    if not takes:
        sys.exit(f"error: no s<N>.wav in {a.raw}; run scripts/prepare_takes.py first")
    out = {}
    for t in takes:
        r = subprocess.run([a.whisper, "-m", a.model, "-l", a.lang, "-nt", "-f", t], capture_output=True, text=True, encoding="utf-8", errors="replace")
        if r.returncode != 0:
            sys.exit(f"error: whisper failed on {t}:\n{r.stderr[-800:]}")
        out[os.path.splitext(os.path.basename(t))[0]] = " ".join(r.stdout.split())
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
