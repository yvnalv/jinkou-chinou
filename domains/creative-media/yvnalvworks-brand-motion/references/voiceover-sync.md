# Voiceover Sync (recorded voice to reel)

How a reel goes from estimated timings to Yovan's real voice. First used on "The AI Engineering Workflow" (2026-11-12); since "How LLM Tokens Are Counted" (2026-11-13) the captions are timed with **MMS forced alignment**, which put every matched caption within 0.05 s of the spoken words. The tools ship in `assets/reel-starter/scripts/`.

## 1. Recording convention

- One take per scene, in scene order, recorded from the teleprompter guide (iPhone, 48 kHz is fine).
- Files land in the reel's OneDrive folder under `voiceover/`, usually `Recording (N).m4a`. Gaps in numbering are normal (discarded takes); very short, near-silent files are false starts.
- Never edit or delete the originals. All outputs are new files.

## 2. Match takes to scenes

1. Convert each take to 16 kHz mono WAV inside the reel project (`vo/`), using the bundled ffmpeg (`node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe`; there is no system ffmpeg on PATH).
2. `npm run transcribe -- vo/<take>-16k.wav ...` (whisper.cpp 1.5.5, `small.en`, local). Use the transcript only to confirm **which scene each take is** and **what was actually said**. Its word timestamps are rough.
3. Compare each transcript with the scene's `spoken` line. Whisper mishears jargon ("evils" for evals, "sip" for ship); treat those as the script. Whisper also invents words: on PPE Part 5 it "heard" the hook's last phrase twice in a take read once, and it turns numbers into fragments ("7 and 3 and 8" for "seventy three and eighty three").
4. **Check every take with forced alignment** before joining (run with the `.venv-omnivoice` interpreter):

   ```text
   "<venv>" scripts/check_takes.py --reel "<reel folder>/reel.json" --model "<mms-fa>" --takes "<take scene 1>" ...
   ```

   Per take it reports where speech starts, where the last word ends, `cutOff` (last word within 0.15 s of the end of the file: re-record or ask), `low` (words scoring under 0.3: probably skipped or said differently), and `heard` (MMS's own letters, with no script to guide it). Read `heard` for every `low` word: a skipped word ("is the machine" for "is on the machine"), a swap ("a computer" for "the computer"), or a number said another way ("onefortyone" for 141). Numbers said differently get a `SPOKEN` entry in `align_mms.py`; real wording changes are flagged to Yovan, and the caption changes only if he confirms. The script exits 1 when anything is flagged.

## 3. Speed

Ask the speed if it was not given. Yovan has used **1.1x to 1.2x** (1.2x turns a natural 135 WPM into about 160, a normal reels pace; the PPE series used 1.1x, then 1.15x). `atempo` keeps the pitch. Keep the final reel under 3 minutes.

**Volume.** Only when asked (for example "increase volume 1.2"): pass `--gain 1.2` to `align_voiceover.py`. The gain is applied after the -16 LUFS normalization and lowered automatically if it would push the peak past 0.98, because the bundled ffmpeg has no limiter. The result reports the gain used and the final peak (1.2x on a normalized voice peaked at 0.71).

## 4. Align, join, speed up

```text
npm run align -- --reel "<reel folder>/reel.json" --takes "<scene 1 take>" ... --speed 1.2 [--gain 1.2] --out vo-out
```

What it does, and why it is accurate:

- Pauses (`silencedetect`, -38 dB, 0.25 s) split each take into speech segments; blips under 0.3 s are ignored.
- The scene's script is split into phrases at `, . : ? !`. A natural read pauses at punctuation, so segments and phrases line up one to one (too many segments: the closest pair merges; too few: phrases are grouped by dynamic programming on syllable counts).
- Words inside a segment are spread by syllables, giving each caption cue a start and end.
- Takes are trimmed (0.12 s before speech, 0.18 s after), joined with a 0.25 s lead-in and 0.45 s gaps, loudness-normalized to -16 LUFS, and sped up.

Outputs: `vo-out/voiceover.wav`, `captions.json`, `captions.srt`, `alignment.json` (trim points and segments per take). Read `alignment.json`: each take's segment count should equal its phrase count.

## 5. Time the captions to the words (MMS forced alignment, default)

Pause-based timing (step 4) is exact where Yovan pauses but only estimates inside a phrase said in one breath (it was 2.4 s off on "Every message you send carries luggage you never see"). Whisper's word times are not a fix: Whisper smears words across pauses and was 2 s wrong at a take boundary. Forced alignment knows the exact words and finds where each one is spoken.

```text
ffmpeg -i vo-out/voiceover.wav -ar 16000 -ac 1 vo/final-16k.wav
"<venv>" scripts/align_mms.py \
    --reel "<reel folder>/reel.json" --audio vo/final-16k.wav \
    --model "<mms-fa>" --captions vo-out/captions.json
```

- Model: MMS-300m forced aligner (`MahmoudAshraf/mms-300m-1130-forced-aligner`), stored in `remotion-demos/models/mms-fa` (1.2 GB; `<mms-fa>` above); the interpreter is the shared `remotion-demos/.venv-omnivoice` (torch, torchaudio, transformers; `<venv>` above is its `Scripts/python.exe`). The `remotion-demos` folder is `D:\yvnalv\AI Skills\remotion-demos` on the desktop and `C:\yvnalv\yvnalvworks\remotion-demos` on the laptop.
- Written forms are mapped to how they are said: numbers are spelled out automatically (`66` to "sixty six", `0.25` to "zero point two five"), and `SPOKEN` in the script holds everything else (for example `GPT-4o` to "g p t four o"); add an entry for a product name, or for a number said another way ("a quarter", "three thousand").
- Each caption starts at its first word and ends at its last word, held to the next caption across breaths under 0.6 s. The script reports low-confidence words; check that their captions still land in speech.
- If a number comes back low here too, read how it was said in `check_takes.py`'s `heard` and add a `SPOKEN` entry ("141": "one forty one"), then align again.
- **Verify** before rendering: `npm run verify -- vo-out/captions.json vo/final-16k.wav [vo/final-16k.words.json]` checks that cues are in order and that no cue starts inside a pause (exit 1 otherwise). Spot-check a few cue starts against the pauses too. Where MMS and Whisper disagree on a cue start, trust the pause: the voice resuming right at the MMS time settles it (on PPE Part 6, Whisper was 0.4 to 0.8 s off on three cues; MMS matched the audio).

### Fallback: Whisper refinement (no GPU venv or model)


```text
ffmpeg -i vo-out/voiceover.wav -ar 16000 -ac 1 vo/final-16k.wav
npm run transcribe -- vo/final-16k.wav
npm run refine -- --captions vo-out/captions.json --words vo/final-16k.words.json
```

Cues snap to Whisper's time for their first two words (matched as a pair, never before the previous cue; within 0.8 s, or up to 3 s when the match is unique), and ends come from Whisper's time for the last word. Use only when MMS is unavailable, and check the result against detected silences: Whisper is unreliable right at pauses, exactly where step 4 is already exact.

If the MMS model is missing, download it from the Hugging Face mirror (the fbaipublicfiles download of torchaudio's `MMS_FA` fails on an expired certificate).

## 6. Render and deliver

1. Copy `vo-out/voiceover.wav` to `public/`, `vo-out/captions.json` to `src/data/`, set `VOICEOVER_FILE = 'voiceover.wav'` in `src/voiceover.ts`. Every animation beat follows the new cue times automatically.
2. Typecheck, render both versions (captions and clean, both with voice), and check the audio stream exists (`ffprobe`).
3. Sample a frame at every beat: faster pacing gives animations less time, so confirm each one finishes before its panel leaves.
4. Copy into the reel folder: both MP4s, `voiceover/voiceover-final-<speed>x.wav`, `voiceover/alignment.json`, and the aligned `captions.srt` / `captions.json` (replacing the estimates). Mark `reel.json` `video.voiceover.captionsAligned: true` so `build_reel_package.py` will not overwrite them.

## Gotchas

- The bundled ffmpeg has `loudnorm`, `atempo`, `silencedetect`, `volume`, but not `highpass`, `acompressor`, `dynaudnorm`, `alimiter`, `afade`, the `select` video filter, or the raw `s16le` output format (decode to `-f wav` instead).
- Run Python with Windows paths (`D:/...`). A Git Bash path like `/d/...` becomes `D:\d\...` in Windows Python and silently writes to the wrong folder.
- `installWhisperCpp` 1.6.2 hangs on Windows; use 1.5.5. Check model downloads finished (`small` is about 487 MB).
