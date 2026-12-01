# Voiceover Sync (recorded voice to reel)

This is how a reel goes from estimated timings to Yovan's real voice. Since 0.12.0 it is the same per-take pipeline as Databro:
- every take is cleaned of fan noise;
- every take is forced-aligned to its own scene;
- long pauses are trimmed;
- the voice is sped up **1.1x** and made loud (**-14 LUFS**);
- each take is placed on its scene, so every caption and reveal lands on the spoken word.

Tested on the "How LLM Tokens Are Counted" takes (2026-12-01): 7 takes, 31 captions, mean caption offset 0.010 s, max 0.029 s (`verify_sync.py` PASS). The scripts ship in `assets/reel-starter/scripts/`.

**Contents:** 1. Tools · 2. Recording convention · 3. The pipeline · 4. Wording checks · 5. Speed and loudness · 6. Deliver · 7. Gotchas

## 1. Tools (this machine)

| What | Where |
|---|---|
| Alignment venv (torch, torchaudio, transformers, numpy) | `C:\yvnalv\yvnalvworks\remotion-demos\.venv-omnivoice\Scripts\python.exe` (`<venv>` below) |
| MMS forced aligner | `C:\yvnalv\yvnalvworks\remotion-demos\models\mms-fa`, set `YVNALVWORKS_ALIGN_MODEL` to it or pass `--model` |
| whisper.cpp | `C:\yvnalv\yvnalvworks\remotion-demos\yvnalvworks-ppe-part2\whisper.cpp\main.exe` with `ggml-small.bin` (multilingual; `ggml-small.en.bin` works too), set `YVNALVWORKS_WHISPER` and `YVNALVWORKS_WHISPER_MODEL` |
| ffmpeg | The one Remotion bundles (`node_modules/@remotion/compositor-*/`), found automatically. It has `atempo` and `loudnorm`, but no `fps`, `xstack`, or limiter filters. |

Run Python with Windows paths (`C:/...`). A Git Bash path like `/c/...` becomes `C:\c\...` in Windows Python.

## 2. Recording convention

- One take per scene, in scene order, read from the teleprompter guide that `/yvnalvworks-content-ideas` writes (iPhone, 48 kHz is fine). Relaxed pace (about 140 words per minute): the sync speeds it up.
- Files land in the reel's OneDrive folder under `voiceover/`, usually `Recording (N).m4a`. The number in the file name sets the order, and gaps in numbering are normal. Near-silent false starts are skipped.
- Never edit or delete the originals. All outputs are new files in the Remotion project.

## 3. The pipeline

Copy the reel's `reel.json` (from the OneDrive folder) to `src/data/reel.json` first. Then, from the project:

```text
1  python scripts/prepare_takes.py "<reel folder>/voiceover"        # -> vo/raw/s<N>.wav (16 kHz) + s<N>-48k.wav
       [--order "Recording (2).m4a" "Recording (4).m4a" ...]         # when the folder also holds retakes or old renders
2  "<venv>" scripts/denoise.py                                      # fan and AC noise out (about -15 to -24 dB)
3  python scripts/transcribe.py                                     # what was actually said, per take (never for timing)
4  "<venv>" scripts/score_variants.py vo/variants.json              # only when a wording is unsure (section 4)
5  "<venv>" scripts/sync_voiceover.py                               # align, trim pauses, 1.1x, -14 LUFS -> public/vo/s<N>.wav
6  npm run timeline:voice                                           # captions.json, scenes.json, public/voiceover.wav, voiceover.ts
7  npm run typecheck && npm run render                              # (render:lowmem with about 3 GB free RAM)
8  "<venv>" scripts/verify_sync.py out/reel-captions.mp4            # PASS: mean |offset| < 0.1 s, max < 0.25 s
```

- **Step 1** clears old `s*.wav` files first (stale takes and `.orig` copies would otherwise be reused). It exits 2 when the take count differs from the scenes in `src/data/reel.json`.
- **Step 2** keeps each original as `s<N>-48k.orig.wav` and rewrites the cleaned 48 kHz and 16 kHz files.
- **Step 5** prints, per scene: take length, clip length, pauses trimmed, input loudness, and low-confidence words (score under 0.3). A low-confidence "the" or "you" is normal. A low-confidence content word means it was probably said differently (section 4).
- **Step 6** lays the scenes end to end:
  - 0.1 s before the hook speaks;
  - 0.2 s before and 0.3 s after each later scene's voice;
  - 2.2 s of end card after the last word.

  It writes absolute times to `src/data/captions.json` (read by `at(id)`) and `src/data/scenes.json` (read by `sceneStart(n)`, `wordAt(n, word)`). It places the clips into `public/voiceover.wav` and sets `VOICEOVER_FILE`. Every animation follows the new timing on the next render.
- Without a recording, `npm run timeline` writes an estimate from `wpm` and `voSpeed` in `reel.json`, so the reel can be built and reviewed silent before Yovan records.

`check_takes.py` is an optional pre-check. It forced-aligns whole takes to their `spoken` line and reports cut-off endings, skipped words, and MMS's own reading (`heard`). It's heavy on RAM, so on a busy machine pass a few takes per run.

## 4. Wording checks (what was actually said)

Captions must match the spoken words.
1. Read the `transcribe.py` output next to each scene's `spoken` line. Whisper mishears jargon and turns numbers into digits. Treat those differences as the script, not as changes.
2. When a real difference is possible, score both wordings on the take and keep the higher score.

   Example: s6 of the LLM tokens reel was read "the language you write **in** matters", and that wording scored -523 against -534 for the script.

   ```json
   {"vo/raw/s6.wav": ["Even the language you write matters: in a quick test", "Even the language you write in matters: in a quick test"]}
   ```

3. Update `spoken` and the cue text in `src/data/reel.json` (and in the OneDrive `reel.json`), then sync.
4. Numbers, acronyms and product names must be spelled for the aligner the way they are said. `scripts/en_text.py` already handles:
   - `3,000` as "three thousand", `2026` as "twenty twenty six", `25%` as "twenty five percent";
   - capital acronyms read letter by letter (`LLM` is "el el em"), except words in `SAID_AS_WORD` such as RAG and JSON;
   - fixed readings in `SAY` (`GPT-4o`, `SQL`, `PyTorch`, ...).

   Add a `SAY` entry when a term is read another way. Captions keep the written form.

## 5. Speed and loudness

- **Speed:** 1.1x by default (Yovan's choice since 2026-12-01, same as Databro). Pass `--speed 1.2` only when asked. `atempo` keeps the pitch.
- **Loudness:** -14 LUFS integrated, true peak -1 dBTP, two-pass `loudnorm` per scene. A finished reel measures about -15 to -16 LUFS overall, because the gaps and SFX count too. `--gain` adds volume on top (peaks limited) only when asked.
- **SFX** stay well under the voice (`src/sfx.tsx` default volumes). No background music.

## 6. Deliver

Run `python scripts/write_deliverables.py --dest "<reel folder>" --slug <topic> [--extra-video <topic>-b-flow=out/reel-b.mp4]`. It copies these into the reel's OneDrive folder:
- `<slug>-captions.mp4` (the deliverable; the clean render only with `--with-clean`);
- the A/B variant, if passed;
- the aligned `captions.json` and `captions.srt`;
- `voiceover/voiceover-final-1.1x.wav`.

It also updates `reel.json` (`video.voiceover.captionsAligned: true`, takes, speed, loudness), so `build_reel_package.py` won't overwrite the aligned captions.

## 7. Gotchas

- **ffmpeg from Python:** always `-nostdin`, and one filter thread (`-filter_threads 1`) while torch is loaded. Otherwise the bundled ffmpeg 7.1 can crash with "Assertion best_input >= 0 failed" (2026-12-01). `sync_voiceover.py` does both and retries a crash.
- **Low RAM:**
  - The aligner needs about 1.5 GB. If it fails with "not enough memory" or "paging file is too small", close heavy apps or wait, then rerun.
  - Never run the aligner and a render at the same time.
  - Score one take per `score_variants.py` run.
- Old renders in the `voiceover/` folder (for example `voiceover-final-1.2x.wav`) count as takes. Pass `--order`.
- Re-running `build_reel_package.py` after the sync keeps the aligned captions only while `video.voiceover.captionsAligned` is true.
