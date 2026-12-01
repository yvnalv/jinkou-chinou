# Databro Reel Production Guide (9:16, Ink & Fill, recorded voiceover)

The end-to-end procedure for a Databro Reel / TikTok / Short built from `assets/reel-starter/`, written so any capable model in any agent produces the same result. Proven on "Gate KAI Kenal Wajah Kamu, Gimana Caranya?" (2026-11-23, 77 s, 9 scenes, mean caption offset 0.010 s).

**Contents:** 1. Stages and gates · 2. One-time tool setup · 3. Project setup · 4. script.json · 5. Scene design at 9:16 · 6. Visual review · 7. Voiceover sync · 8. Render, verify, deliver · 9. Troubleshooting

Reels built from real screen captures (a site walked through in a browser, auto-zoom, highlights on the spoken words) add a capture stage between B and C: follow `references/walkthrough-capture-guide.md` for that stage and this guide for everything else.

---

## 1. Stages and gates

| Stage | Output | Gate |
|---|---|---|
| A. Script + storyboard + cover plan | approved content idea (from `/databro-content-ideas`) | user approves before any render |
| B. Build with an estimate timeline | `src/data/script.json`, `src/post.tsx`, review stills | every review still checked (section 6) |
| C. Creator records the takes | one take per scene in the delivery folder's `voiceover/` | take count = scene count |
| D. Sync | `public/vo/s<N>.wav`, `alignment.json`, aligned timeline | low-confidence words checked |
| E. Render + verify | `out/reel.mp4` (captioned; the creator does not need the no-caption render unless asked), `out/cover.png` | `verify_sync.py` prints PASS |
| F. Deliver | delivery folder files | `check_text.py` 0 errors; status "Review" until the user approves |

Never skip a gate, never render the final video before stage A is approved, and never report a check as passed without running it.

## 2. One-time tool setup (per machine)

| Tool | Needed for | Setup |
|---|---|---|
| Node.js 18+ and npm | Remotion render | `npm install` in the project; Remotion also bundles an ffmpeg with `atempo` and `loudnorm` (found automatically by the scripts) |
| Python 3.10+ | `prepare_takes.py`, `transcribe.py`, `build_timeline.py`, `write_deliverables.py`, `check_text.py` | standard library only |
| Alignment venv | `sync_voiceover.py`, `verify_sync.py` | `python -m venv .venv-align` then `.venv-align/Scripts/pip install torch torchaudio transformers numpy` (CPU builds are enough; tested with torch 2.8.0+cpu) |
| MMS forced aligner weights | alignment | download the Hugging Face repo `MahmoudAshraf/mms-300m-1130-forced-aligner` into a folder, for example `.venv-align/Scripts/python -c "from huggingface_hub import snapshot_download; snapshot_download('MahmoudAshraf/mms-300m-1130-forced-aligner', local_dir='models/mms-fa')"`. The folder must hold `config.json`, `vocab.json` and the weights. (The torchaudio download host serves an expired certificate, so use this mirror.) |
| numpy (the alignment venv has it) | `denoise.py`, `make_sfx.py` | already in the venv |
| Playwright (npm, in `capture/` only) | walkthrough capture | see `references/walkthrough-capture-guide.md`; list what will be installed and wait for the creator's yes |
| whisper.cpp + `ggml-small.bin` | transcription | any whisper.cpp build: the binary is `main`/`main.exe` in older builds and `whisper-cli` in newer ones. Remotion's `@remotion/install-whisper-cpp` package can install it and download the model; check its docs for the current API. |

Then set three environment variables once (user level), so every agent and model uses the same tools without hunting for paths:

```text
DATABRO_WHISPER        full path to the whisper.cpp binary
DATABRO_WHISPER_MODEL  full path to ggml-small.bin
DATABRO_ALIGN_MODEL    full path to the mms-fa folder
```

Run the alignment scripts with the venv's Python (`<venv>/Scripts/python.exe` on Windows, `<venv>/bin/python` elsewhere). Without the venv they stop with an install hint; `--help` works everywhere.

## 3. Project setup

1. Copy `assets/reel-starter/` to `jinkou-chinou/outputs/databro-<topic>-reels/` (or another folder outside OneDrive; OneDrive sync fights `node_modules`).
2. `npm install`. To reuse another project's `node_modules` on Windows, create a junction with PowerShell `New-Item -ItemType Junction -Path <new>\node_modules -Target <old>\node_modules` (Git Bash mangles `mklink /J`).
3. `npm run typecheck` and `node scripts/stills.mjs` on the untouched copy: it must render the example. If it does not, fix the setup before writing anything.

## 4. `src/data/script.json`

```json
{ "title": "...", "fps": 30, "scenes": [
  { "id": "s1-hook", "label": "Hook: ...", "transitionIn": "start", "vo": "full spoken sentence(s)",
    "chunks": [ { "text": "GATE KAI", "key": "gate" }, { "text": "KENAL WAJAH KAMU", "key": "face" } ] } ] }
```

* One scene per recorded take, in order. Ids are `s<N>-<slug>`; `transitionIn` is `start` for the first scene, then `slide-from-right` (or `slide-from-bottom` into the CTA, or `fade`).
* `vo` is the words as spoken. Before recording it is the approved script; after recording it is the corrected transcript.
* `chunks` are the captions: ALL CAPS, 2 to 4 words, cut at breath groups, together exactly the spoken words in order. Write numbers as shown on screen (`1.850 ANGKA`, `79%`); `indo_text.py` spells them for alignment. Add new read-aloud terms (acronyms, code names) to `_SAY` in `scripts/indo_text.py` (for example `"pca": "pi si ei"`).
* A `key` on a chunk creates a cue: the frame where that chunk's first word is spoken. Scenes reveal their visuals on cues, so key every chunk that should trigger a reveal.
* `python scripts/build_timeline.py` makes an estimate timeline (6.9 syllables per second at the 1.1x default); after sync, `--alignment src/data/alignment.json` replaces it with real timing. Scene length = 12-frame head + voice + 14-frame tail (+ 24-frame outro on the last scene); transitions overlap 12 frames.

## 5. Scene design at 9:16

* **Stage:** scenes draw inside the content stage, 900 x 1180 px at x 90 / y 250 of the 1080 x 1920 frame. Lockup and handle sit above it, captions at Y 1480 below it, so nothing collides with them. Stage-local y 0 to about 60 is the `Rail`, the headline starts at y 92 (`SceneTitle`, lavender Open Sans 56, one lime phrase), and content fills about y 180 to 1170.
* **Ink & Fill everywhere** (`references/databro-ink-fill-style.md`): filled shapes with ink edges, icons inside shapes, filled pills for labels, cream cards only for real objects (screens, cards, code windows, number cards), diagrams on the canvas. One lime focus per scene; teal = good or done; grey = background or discarded; coral only for failure.
* **Pipeline rail:** for process stories, a `Rail` of 3 to 5 short steps shows where the viewer is (done teal, current lime, next grey).
* **People:** draw them with `FaceIllo` (geometric, variants a / b / c) and label them "ilustrasi". Never put a real person's photo in a scene or on the cover, even from a public dataset.
* **Data:** charts, grids and numbers come from real runs (export them to `src/data/*.json`); illustrative values are labeled "ilustrasi". Put the source or disclaimer on screen when a number could be mistaken for a benchmark.
* **Motion:** every reveal is keyed to a cue (`cue(id, 'key')`) with `Pop`, `useSpr` or `useRamp`; nothing important appears before its words are spoken. Keep SFX quiet (0.14 to 0.32) and on the same cues.
* **CTA:** the last scene component returns an empty stage; `CtaCard` draws the fixed end card over it with `CTA_HEADLINE` (at most 2 lines) and `CTA_DISCLAIMER`.
* **Cover:** `PostCover` uses `<Cover format="reel">` with the option (scene or board) the last delivered post did not use (`coverType` in the newest `content-spec.json` under `Feed\` and `Reels\`). Keep title and hero inside Y 380 to 1500.

## 6. Visual review (required after every layout change)

`node scripts/stills.mjs` renders `out/cover.png` and, per scene, one frame just after its last reveal (`out/review/f<frame>.png`); pass frame numbers to render others (for example mid-animation frames: `node scripts/stills.mjs 330 1250`). Open every image and check:

- [ ] Headlines fit their lines (no orphan word, no overlap with the content below).
- [ ] No element overlaps another, runs off the stage, or is cut at the stage edge.
- [ ] Text sits inside its card; badges do not cover text.
- [ ] Nothing important lies below stage y 1170 (frame Y 1420): the caption band must stay clear.
- [ ] Each scene has one clear lime focus; no outline-only shapes; no accidental shapes (a flattened data grid can draw pictures by accident; shuffle it).
- [ ] Large empty areas are intentional.
- [ ] The cover reads in the 3:4 crop (Y 240 to 1680).

If your model or agent cannot view images, stop here and ask the user to review `out/review/` and `out/cover.png` before rendering the video. Do not claim the layout was checked.

## 7. Voiceover sync

1. `python scripts/prepare_takes.py "<delivery folder>/voiceover"`: orders takes by the number in the file name (gaps are fine), skips near-silent false starts, writes `vo/raw/` and `vo/takes.json`. The scene count must equal the take count; if not, ask the user which take belongs where and pass `--order`.
1b. `<venv python> scripts/denoise.py`: removes steady background noise (fan, AC hum) by spectral gating before the speed-up and loudness boost, keeps the originals as `vo/raw/s<N>-48k.orig.wav`, and prints the noise floor before and after per take (typically 9 to 24 dB lower; takes with few pauses improve least). Always run it: the loudness boost would otherwise raise the hum too.
2. `python scripts/transcribe.py`: whisper text per take. It mishears names and English terms; use it only to learn the words.
3. Correct each scene's `vo` and `chunks` in `script.json` to the words actually spoken (keep the creator's wording even where it differs from the script; fix only mishearings). When whisper and the script disagree on a small word (a dropped "bro" or "di", a year read in English or Indonesian), write the candidates to a JSON file and run `<venv python> scripts/score_variants.py variants.json`: the highest score is what was said.
4. `<venv python> scripts/sync_voiceover.py` (speed **1.1x** and **-14 LUFS** by default, the creator's preference since 2026-12-01; pass `--speed 1.2` only when asked): prints per scene the take length, clip length, trimmed pauses, and low-confidence words. Low confidence on spelled-out numbers or acronyms is normal; on ordinary words it usually means the transcript does not match the audio, so recheck step 3.
5. `python scripts/build_timeline.py --alignment src/data/alignment.json`, then review stills again (scene lengths changed).

## 8. Render, verify, deliver

1. `npm run render` and `npm run cover` (a few minutes each; run them in the background if the agent allows). Render the no-caption version (`npm run render:nocc`) only when the creator asks. Reels with capture clips are heavy: on a machine with about 3 GB free RAM render with `--concurrency=1 --offthreadvideo-cache-size-in-bytes=134217728` (about 5 minutes per 80 s reel). For an A/B test render each variant composition (`Reel`, `ReelB`) to its own file.
2. `<venv python> scripts/verify_sync.py out/reel.mp4`: must print PASS (mean caption offset under 0.1 s, every caption within 0.25 s).
3. Write the caption body (hook first line = cover question, story, data note, disclaimer, CTA) to a text file, then:
   `python scripts/write_deliverables.py --dest "<OneDrive>\03. Databro\Contents\Instagram\Reels\[YYMMDD] <Judul>" --idea <content-idea.json> --caption <caption-body.txt> --slug databro-<topic> --cover-type scene|board --hashtags "..." --built-with "<model id>" [--extra-video reel-B-flow=out/reel-B-flow.mp4] [--with-nocc]`
   Captioned video only by default; `--extra-video` delivers an A/B variant next to it and lists it in `content-spec.json`; `--with-nocc` adds the no-caption render when it was asked for.
4. `python <skill-dir>/scripts/check_text.py "<delivery folder>" src`: 0 errors. Warnings about long caption chunks are acceptable only if the chunk matches a breath group.
5. Report to the user: delivery path, duration, what was checked (stills reviewed, PASS numbers, lint), and what was not.

## 9. Troubleshooting

| Symptom | Fix |
|---|---|
| Native exe cannot open a file under Git Bash | Pass Windows-style paths (`C:/Users/...`), not `/c/Users/...`. |
| `Unable to allocate ... MiB` when loading a dataset | Free memory or load a smaller subset; scripts never need the whole dataset. |
| `src/post.tsx SCENES has no component for scene "..."` | Every id in `script.json` needs a component in `SCENES`. |
| Captions late or early by a word | The transcript in `script.json` does not match the audio; fix step 7.3 and re-sync. |
| `npx` prints npm notices before typecheck | Harmless; check the exit code, not the output. |
| Render shows the example, not your post | `src/post.tsx` still re-exports the example. |
| `Compositor error: Output changed` on a capture clip | The clip is full-range `yuvj420p` (JPEG screencast frames). Rebuild it with `capture/assemble.mjs`, which converts to TV-range `yuv420p`. |
| `Chrome ran out of memory` or `ERR_INSUFFICIENT_RESOURCES` during render | Lower the load: `--concurrency=1 --offthreadvideo-cache-size-in-bytes=134217728`. Disk space is rarely the cause. |
| `not enough memory` in `score_variants.py` | Score one take per run. |
| ffmpeg: `No option name near '30'` | Remotion's ffmpeg has no `fps` filter; use `-fps_mode cfr -r 30` (as `assemble.mjs` does). Its filters include `scale`, `format`, `atempo`, `loudnorm`, not `afftdn` (hence `denoise.py`). |
