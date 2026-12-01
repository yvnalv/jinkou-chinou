#!/usr/bin/env python3
"""Pick what was actually said in a take when the transcript is unsure (a dropped "so" or "just", "it is"
or "it's", a year read as "twenty twenty-six" or "two thousand twenty-six"): score each wording by its total CTC forced-alignment log-likelihood on
the take's audio. Higher = closer to the audio. Compare variants of the same take only; a word that was
not spoken costs far more than its length.

  <venv python> scripts/score_variants.py variants.json [--model <mms-fa dir>]   (default $YVNALVWORKS_ALIGN_MODEL)

variants.json: {"vo/raw/s1.wav": ["wording A", "wording B", ...], ...}
On machines with little free RAM, score one take per run.
Prints JSON {"vo/raw/s1.wav": [{"score": -151.6, "text": "..."}, ...]}, best first.
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("variants", help="JSON file mapping a 16 kHz take (vo/raw/s<N>.wav) to candidate wordings")
    ap.add_argument("--model", default=os.environ.get("YVNALVWORKS_ALIGN_MODEL"), help="MMS forced-aligner folder (default $YVNALVWORKS_ALIGN_MODEL)")
    a = ap.parse_args()
    try:
        import torch
        import torchaudio.functional as F
        from transformers import Wav2Vec2ForCTC
    except ImportError:
        sys.exit("error: needs torch, torchaudio and transformers; run it with the alignment venv (references/voiceover-sync.md)")
    from sync_voiceover import chunk_words, read_wav

    if not a.model or not os.path.isfile(os.path.join(a.model, "vocab.json")):
        sys.exit("error: aligner model folder not found; pass --model or set YVNALVWORKS_ALIGN_MODEL")
    vocab = json.load(open(os.path.join(a.model, "vocab.json"), encoding="utf-8"))
    model = Wav2Vec2ForCTC.from_pretrained(a.model).eval()
    out = {}
    for wav, variants in json.load(open(a.variants, encoding="utf-8")).items():
        x, _ = read_wav(wav)
        x = (x - x.mean()) / (x.std() + 1e-7)
        with torch.inference_mode():
            lp = torch.log_softmax(model(torch.from_numpy(x).unsqueeze(0)).logits.float(), dim=-1)
        rows = []
        for v in variants:
            t = [vocab[c] for w in chunk_words(v) for c in w]
            _, sc = F.forced_align(lp, torch.tensor([t], dtype=torch.int32), blank=vocab.get("<blank>", 0))
            rows.append({"score": round(float(sc.sum()), 2), "text": v})
        out[wav] = sorted(rows, key=lambda r: -r["score"])
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
