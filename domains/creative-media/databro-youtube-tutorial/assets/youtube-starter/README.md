# Databro YouTube tutorial starter (Ink & Fill, 16:9)

Remotion project for Databro YouTube tutorials (1920 x 1080, 8 to 30 minutes): Ink & Fill segments inside `DatabroBaseCanvas` (lockup, `@databro.id`, captions at Y 940), a chapter rail and chapter cards, live-coding captures in a cream browser frame with auto-zoom, a 12 s end screen for YouTube's end-screen elements, a 1280 x 720 thumbnail, the recorded-voiceover pipeline (order takes, denoise, transcribe, forced-align, 1.1x, -14 LUFS, re-time captions, verify), and the live-coding capture kit for a local JupyterLab. The procedure is in the skill's `references/youtube-tutorial-guide.md` and `references/livecoding-capture-guide.md`.

It ships an example ("Analisis Data Pertama Kamu di JupyterLab", 4 segments, estimate timeline, a simulated notebook instead of a capture), so a fresh copy renders immediately.

## Use it

1. Copy this folder outside OneDrive (for example `jinkou-chinou/outputs/databro-yt-<topic>/`), then `npm install` (or link an existing `node_modules` with a PowerShell junction) and `cd capture && npm install` when you will record.
2. Write `src/data/script.json` (one segment per take; `"chapter"` on segments that start a chapter) and run `python scripts/build_timeline.py`.
3. Write `src/post.tsx` (replace the example): one component per segment id, `sfx()`, `END_HEADLINE`, `PostThumbnail`.
4. `npm run typecheck`, `node scripts/stills.mjs`, open every PNG.
5. Record captures (`capture/`, after asking), the creator records the takes, then `prepare_takes.py`, `denoise.py`, `transcribe.py`, correct `script.json`, `sync_voiceover.py`, `build_timeline.py --alignment src/data/alignment.json`, stills again.
6. `npm run render`, `npm run thumbnail`, `verify_sync.py out/tutorial.mp4` (PASS), then `write_youtube_deliverables.py` into the delivery folder.

## Files

| Path | Purpose |
|---|---|
| `src/Tutorial.tsx` | Generic composition: 16:9 base canvas with the tutorial stage, TransitionSeries of `SCENES`, voiceover clips, SFX, 12 s end screen. Not edited per video. |
| `src/post.tsx` | The tutorial being built: `SCENES`, `sfx`, `END_HEADLINE`, `PostThumbnail`. Ships the example. |
| `src/yt-kit.tsx` | 16:9 kit: `STAGE`, `Stage16`, `ChapterRail`, `CaptureFrame`, `ChapterCard`, `SideNote`, `EndScreen`. |
| `src/thumbnail.tsx` | `Thumbnail` template (1280 x 720): tag, 2 or 3 title lines with one lime keyword, hero on the right, scribble at the bottom. |
| `src/capture/CaptureView.tsx` | Capture player: `seg(f0, f1, t0, t1)` segments, auto-zoom from the event log, click rings, `MarkBox`. |
| `src/Root.tsx`, `src/index.ts`, `src/fonts.ts` | Compositions `Tutorial` (1920 x 1080) and `Thumbnail` (1280 x 720); entry point; fonts. |
| `src/timeline.ts` | Reads `src/data/timeline.json`; `cue(segmentId, key)`. |
| `src/theme.tsx`, `src/ink.tsx`, `src/kit.tsx`, `src/scene.tsx` | Databro tokens, Ink & Fill kit (`InkCard`, `InkPill`, `InkBadge`, `InkCodeWindow`), motion helpers (`Pop`, `useSpr`, `Pill`), scene pieces (`InkLaptop`, `ShortDesk`, ...). |
| `src/brand/` | `DatabroBaseCanvas`, `DatabroCaptions`, `DatabroLogoLockup`, `databro.brand.ts` (16:9 preset). |
| `src/data/script.json`, `src/data/timeline.json` | Example segments (with `chapter`) and their estimate timeline. |
| `scripts/start_jupyterlab.py` | Local JupyterLab for recording (127.0.0.1, no token, recording settings); `--dry-run` prints the command. |
| `scripts/write_youtube_deliverables.py` | Delivery folder: video, `captions.srt`, `thumbnail.png`, `description.txt` with chapters, `content-spec.json`; `chapterWarnings` for YouTube's chapter rules. |
| `scripts/stills.mjs` | Thumbnail plus one review frame per segment and one of the end screen. |
| `scripts/prepare_takes.py`, `denoise.py`, `transcribe.py`, `score_variants.py`, `sync_voiceover.py`, `build_timeline.py`, `verify_sync.py`, `indo_text.py`, `media.py` | Voiceover pipeline, the same as the Databro reels (1.1x, -14 LUFS by default). |
| `scripts/make_sfx.py` | Regenerates `public/sfx/` riser, impact, swish. |
| `capture/` | Live-coding capture kit (own `package.json`, Playwright 1.65.1): `record.mjs`, `director.mjs` (1280 x 720 at 1.5x), `jupyter.mjs` (JupyterLab helpers), `scenes.mjs` (example segment), `assemble.mjs`, `sheet.mjs`, `jupyter-settings/` (dark theme, 17 px code, no bracket auto-closing, no news popup). |
| `public/` | Avatar, teal scribble, brand SFX, extra SFX. |
| `package.json`, `tsconfig.json`, `remotion.config.ts` | Pinned Remotion 4.0.542, React 18.3.1, react-icons 5.4.0; `render` uses concurrency 1. |

Tested on 2026-12-01: a clean copy type-checks, renders the thumbnail and review frames, and renders the example tutorial (31.9 s with the end screen); `write_youtube_deliverables.py` wrote the delivery folder with chapters and flagged the example's short chapters; `start_jupyterlab.py --dry-run` works and the missing-JupyterLab error is clear. Not tested yet: `capture/jupyter.mjs` against a real JupyterLab (not installed on the creator's machine at the time).
