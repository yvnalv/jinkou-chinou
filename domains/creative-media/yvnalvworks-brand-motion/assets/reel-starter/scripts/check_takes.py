"""Check recorded takes against their scene lines before joining them (MMS forced alignment, per take).

Whisper is good for telling which take is which scene, but it hallucinates (it once "heard" a phrase repeated
at the end of a take that was read only once) and it mishears numbers. Forced alignment knows the exact words, so
it answers the questions that matter before sync:
  - Is every word of the line in the take?   A word that was skipped gets squeezed into a few frames with a
                                              very low score (listed under "low").
  - Was the end cut off?                     The last word ends within 0.15 s of the end of the file.
  - What was actually said?                  "heard" is MMS's own reading of the take, letters only, with no
                                              script to guide it. Read it for numbers ("onefortyone") and
                                              swapped words, then add a SAY entry in en_text.py or flag
                                              the wording change.

Run with the remotion-demos/.venv-omnivoice interpreter (torch, torchaudio, transformers), from the reel project:
  "<venv>/Scripts/python.exe" scripts/check_takes.py --reel src/data/reel.json --model <mms-fa dir> \
      --takes vo/raw/s1.wav vo/raw/s2.wav ...   (or the original recordings, any format)
Takes may be any audio format; they are decoded to 16 kHz mono with the bundled ffmpeg.
Exit code 1 when a take looks cut off or has words that were probably not said.
"""
from __future__ import annotations

import argparse
import gc
import json
import os
import subprocess
import sys
import warnings
from pathlib import Path

import numpy as np
import torch
import torchaudio.functional as F
from transformers import Wav2Vec2ForCTC

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en_text import romanize  # noqa: E402  (same written-to-spoken rules as the caption alignment)
from media import find_ffmpeg  # noqa: E402

warnings.filterwarnings("ignore")
SR = 16000
HERE = Path(__file__).resolve().parent
FFMPEG = find_ffmpeg()  # Remotion's bundled ffmpeg, then PATH
LOW = 0.3          # mean character score under this: the word was probably not said as written
END_MARGIN = 0.15  # last word ending closer than this to the end of the file: probably cut off


def load(path: str) -> np.ndarray:
    """Decode any audio file to 16 kHz mono floats. The bundled ffmpeg has no raw s16le muxer, so it streams a
    WAV; when piped, ffmpeg cannot fill in the data size, so read everything after the 'data' chunk header."""
    raw = subprocess.run([str(FFMPEG), "-nostdin", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", "-f", "wav", "-"],
                         stdin=subprocess.DEVNULL, capture_output=True, check=True).stdout
    data = raw[raw.index(b"data") + 8:]
    return np.frombuffer(data[: len(data) // 2 * 2], np.int16).astype(np.float32) / 32768


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--reel", required=True)
    ap.add_argument("--model", required=True, help="the mms-fa model folder")
    ap.add_argument("--takes", nargs="+", required=True, help="one recording per scene, in scene order")
    a = ap.parse_args()
    scenes = json.loads(Path(a.reel).read_text(encoding="utf-8"))["scenes"]
    if len(a.takes) != len(scenes):
        sys.exit(f"Error: {len(a.takes)} takes for {len(scenes)} scenes")
    vocab = json.loads((Path(a.model) / "vocab.json").read_text(encoding="utf-8"))
    inv = {v: k for k, v in vocab.items()}
    blank = vocab["<blank>"]
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = Wav2Vec2ForCTC.from_pretrained(a.model).to(device).eval()

    report, bad = [], False
    for sc, take in zip(scenes, a.takes):
        x = load(take)
        n = len(x)
        xs = (x - x.mean()) / (x.std() + 1e-7)
        words = [w for w in sc["spoken"].split() if romanize(w)]  # skip pure punctuation
        roman = [romanize(w) for w in words]
        with torch.inference_mode():
            lp = torch.log_softmax(model(torch.from_numpy(xs).unsqueeze(0).to(device)).logits.float(), -1)
            ali, scr = F.forced_align(lp, torch.tensor([[vocab[c] for r in roman for c in r]], dtype=torch.int32, device=device), blank=blank)
        spans = F.merge_tokens(ali[0].cpu(), scr[0].exp().cpu())
        ratio = n / lp.size(1) / SR
        k, out = 0, []
        for w, r in zip(words, roman):
            sp = spans[k:k + len(r)]
            k += len(r)
            out.append((w, sp[0].start * ratio, sp[-1].end * ratio, float(np.mean([s.score for s in sp]))))
        ids, prev, heard = lp[0].argmax(-1).tolist(), None, []
        for i in ids:
            if i != prev and i != blank:
                heard.append(inv[i])
            prev = i
        dur = n / SR
        low = [f"{w} ({c:.2f})" for w, _, _, c in out if c < LOW]
        cut = dur - out[-1][2] < END_MARGIN
        bad |= cut or bool(low)
        del lp, ali, scr, spans, xs  # free each take before the next one (the machine may have little RAM)
        gc.collect()
        report.append({
            "scene": sc["name"], "take": os.path.basename(take), "seconds": round(dur, 2),
            "speechStarts": round(out[0][1], 2), "lastWordEnds": round(out[-1][2], 2), "cutOff": cut,
            "low": low, "heard": "".join(heard).replace("|", " ").strip(),
        })
    print(json.dumps(report, indent=1, ensure_ascii=False))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
