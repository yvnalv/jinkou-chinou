"""Shared helpers for the reel scripts: find ffmpeg, run it, read and write mono 16-bit WAV files.
Standard library only, so prepare_takes.py and transcribe.py run without the alignment venv."""
import glob
import os
import shutil
import subprocess
import wave
from array import array

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def find_ffmpeg(explicit=None):
    """--ffmpeg wins, then the ffmpeg bundled with Remotion (has atempo + loudnorm), then PATH."""
    if explicit:
        return explicit
    for pattern in ("node_modules/@remotion/compositor-*/ffmpeg.exe", "node_modules/@remotion/compositor-*/ffmpeg"):
        hits = sorted(glob.glob(os.path.join(ROOT, pattern)))
        if hits:
            return hits[0]
    found = shutil.which("ffmpeg")
    if found:
        return found
    raise SystemExit("error: ffmpeg not found. Run `npm install` in the project (Remotion bundles ffmpeg) "
                     "or install ffmpeg and pass --ffmpeg <path>.")


def run_ffmpeg(ffmpeg, *args):
    r = subprocess.run([ffmpeg, "-nostdin", "-hide_banner", "-y", *args], stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        raise RuntimeError(r.stderr[-1500:])
    return r.stderr


def wav_peak_dbfs(path):
    """Peak level of a mono 16-bit WAV in dBFS (-inf for digital silence)."""
    with wave.open(path) as w:
        data = array("h", w.readframes(w.getnframes()))
    peak = max((abs(v) for v in data), default=0)
    if peak == 0:
        return float("-inf")
    import math
    return 20 * math.log10(peak / 32768)


def wav_seconds(path):
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate()
