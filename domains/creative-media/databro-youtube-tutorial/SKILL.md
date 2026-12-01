---
name: databro-youtube-tutorial
description: Builds Databro Studio (@databro.id) YouTube tutorials at 16:9, 8 to 30 minutes long, from live-coding captures of a local JupyterLab driven by headed Playwright (code typed like a person, cells run for real, outputs zoomed and annotated) plus the creator's recorded voiceover synced at 1.1x and -14 LUFS, in the Databro Ink & Fill frame with a chapter rail, chapter cards, burned-in captions, a 12 second end screen, a 1280x720 thumbnail, and a delivery folder with YouTube chapters in the description. Always asks before installing anything and before every recording session; never types credentials. Use for a Databro YouTube video, a long-form tutorial, live coding, a Jupyter or Python walkthrough, or a coding screencast for YouTube. Not for Reels, TikTok, Shorts or carousels (use databro-brand-motion) and not for other brands.
metadata:
  version: 0.1.1
---

# Databro YouTube Tutorial

Turns a Databro tutorial idea into a finished 16:9 YouTube video: planned chapters, live coding recorded in a visible browser on a local JupyterLab, the creator's voiceover recorded per segment, and a Remotion edit in Databro's Ink & Fill style with chapters, captions, an end screen and a thumbnail, delivered to the YouTube folder with a ready description.

Builds on `the-motion-designer` (Remotion production) and shares Databro's brand rules with `databro-brand-motion`; the rules this skill depends on are copied below, so it works on its own.

## When to Use

* "Bikin video YouTube Databro, tutorial pandas live coding 15 menit."
* "Rekam live coding di Jupyter buat video tutorial YouTube."
* "Buat tutorial panjang analisis data, ada chapter dan thumbnail-nya."

Do not use it for: Reels, TikTok, Shorts or Instagram carousels (`databro-brand-motion`), research and scripting of short content ideas (`databro-content-ideas`), or any other brand.

## Bundled Resources

Paths are relative to this skill's base directory.

| File | Open it when |
|---|---|
| `references/youtube-tutorial-guide.md` | Planning, scripting, laying out, delivering any tutorial: stages and gates, length by content, structure (hook, chapters, recap, end screen), segments and takes, 16:9 layout, thumbnail, voice, render, publish checklist. |
| `references/livecoding-capture-guide.md` | Recording live coding: consent, JupyterLab environment, geometry, the first-run verification of the Jupyter helpers, writing and recording segments, editing captures to the voice, pitfalls. |
| `scripts/check_text.py` | `python <skill-dir>/scripts/check_text.py <paths>`: lint for em / en dashes, banned pronouns and caption chunk length; run on `src/` and the delivery folder (exit 1 on errors). |
| `assets/youtube-starter/README.md` | Open before building: copy the starter, write `script.json` and `src/post.tsx`, record, sync, render, deliver. |
| `assets/youtube-starter/package.json`, `assets/youtube-starter/tsconfig.json`, `assets/youtube-starter/remotion.config.ts` | Pinned Remotion 4.0.542, React 18.3.1, react-icons 5.4.0; scripts `timeline`, `typecheck`, `stills`, `thumbnail`, `render` (concurrency 1). |
| `assets/youtube-starter/src/index.ts`, `assets/youtube-starter/src/Root.tsx`, `assets/youtube-starter/src/fonts.ts` | Entry point; compositions `Tutorial` (1920x1080) and `Thumbnail` (1280x720); fonts. |
| `assets/youtube-starter/src/Tutorial.tsx` | Generic composition: 16:9 base canvas with the tutorial stage, segments in a TransitionSeries, voiceover clips, SFX, 12 s end screen. Not edited per video. |
| `assets/youtube-starter/src/post.tsx` | The tutorial being built (`SCENES`, `sfx`, `END_HEADLINE`, `PostThumbnail`); ships the example to copy patterns from. |
| `assets/youtube-starter/src/yt-kit.tsx` | 16:9 kit: `STAGE`, `Stage16`, `ChapterRail`, `CaptureFrame`, `ChapterCard`, `SideNote`, `EndScreen`. |
| `assets/youtube-starter/src/thumbnail.tsx` | `Thumbnail` template: tag, 2 or 3 title lines with one lime keyword, hero right, scribble at the bottom. |
| `assets/youtube-starter/src/capture/CaptureView.tsx` | Capture player: `seg(f0, f1, t0, t1)` segments, auto-zoom from the event log, click rings, `MarkBox`. |
| `assets/youtube-starter/src/timeline.ts`, `assets/youtube-starter/src/data/script.json`, `assets/youtube-starter/src/data/timeline.json` | `cue(segmentId, key)`; example segments with `chapter` and their estimate timeline. |
| `assets/youtube-starter/src/theme.tsx`, `assets/youtube-starter/src/ink.tsx`, `assets/youtube-starter/src/kit.tsx`, `assets/youtube-starter/src/scene.tsx` | Databro tokens and fonts, Ink & Fill kit (`InkCard`, `InkPill`, `InkBadge`, `InkCodeWindow`), motion helpers (`Pop`, `useSpr`, `Pill`, `Lime`), scene pieces (`InkLaptop`, `ShortDesk`, `GroundShadow`, ...). |
| `assets/youtube-starter/src/brand/DatabroBaseCanvas.tsx`, `assets/youtube-starter/src/brand/DatabroCaptions.tsx`, `assets/youtube-starter/src/brand/DatabroLogoLockup.tsx`, `assets/youtube-starter/src/brand/databro.brand.ts` | Base canvas, captions, lockup and handle, brand tokens with the 16:9 preset. |
| `assets/youtube-starter/scripts/start_jupyterlab.py` | `python scripts/start_jupyterlab.py <workspace> --python <venv python>`: local JupyterLab on 127.0.0.1 without a token, with the recording settings; `--dry-run` prints the command. |
| `assets/youtube-starter/scripts/write_youtube_deliverables.py` | Delivery folder: video, `captions.srt`, `thumbnail.png`, `description.txt` with chapters, `content-spec.json`; reports `chapterWarnings` (first at 0:00, at least 3, each at least 10 s). |
| `assets/youtube-starter/scripts/stills.mjs` | `node scripts/stills.mjs [frames]`: thumbnail, one review frame per segment, one of the end screen. |
| `assets/youtube-starter/scripts/prepare_takes.py`, `assets/youtube-starter/scripts/denoise.py`, `assets/youtube-starter/scripts/transcribe.py`, `assets/youtube-starter/scripts/score_variants.py`, `assets/youtube-starter/scripts/sync_voiceover.py`, `assets/youtube-starter/scripts/build_timeline.py`, `assets/youtube-starter/scripts/verify_sync.py`, `assets/youtube-starter/scripts/indo_text.py`, `assets/youtube-starter/scripts/media.py` | Voiceover pipeline: order takes, remove fan noise, transcribe, pick spoken wordings, forced-align and speed up 1.1x at -14 LUFS, timeline from alignment, verify the final MP4. Run the alignment scripts with the alignment venv. |
| `assets/youtube-starter/scripts/make_sfx.py` | Regenerates `public/sfx/` (riser, impact, swish). |
| `assets/youtube-starter/capture/package.json` | The capture kit's npm project (Playwright 1.65.1); `npm install` here only, after asking. |
| `assets/youtube-starter/capture/record.mjs` | `node record.mjs <segment ids>`: headed recording per segment (frames, `events.json`, MP4); `--headless` dry runs; `--login --profile <dir>` and `--profile <dir> --confirmed` for a granted session. |
| `assets/youtube-starter/capture/director.mjs` | Cursor, clicks, typing, scrolling, text selection, marks and the event log; 1280x720 at 1.5x. |
| `assets/youtube-starter/capture/jupyter.mjs` | JupyterLab helpers: `openNotebook`, `focusCell`, `newCell`, `typeCode` (insertText, no auto-indent), `runCell` (waits for the prompt, marks the output), `scrollToOutput`. |
| `assets/youtube-starter/capture/scenes.mjs` | Example segment recording; one function per segment. |
| `assets/youtube-starter/capture/assemble.mjs`, `assets/youtube-starter/capture/sheet.mjs` | Frames to a 30 fps TV-range MP4; contact sheets of review PNGs. |
| `assets/youtube-starter/capture/jupyter-settings/@jupyterlab/apputils-extension/themes.jupyterlab-settings`, `assets/youtube-starter/capture/jupyter-settings/@jupyterlab/apputils-extension/notification.jupyterlab-settings`, `assets/youtube-starter/capture/jupyter-settings/@jupyterlab/notebook-extension/tracker.jupyterlab-settings` | Recording settings for JupyterLab (dark theme, 17 px code, line numbers, no bracket auto-closing, no news popup), loaded through `JUPYTERLAB_SETTINGS_DIR`. |
| `assets/youtube-starter/public/databro-avatar.jpg`, `assets/youtube-starter/public/teal-scribble.png`, `assets/youtube-starter/public/brand-kit/logos/databro-avatar.jpg` | Avatar (end screen, thumbnail, lockup) and the hand-made teal scribble (brand asset, never redrawn). |
| `assets/youtube-starter/public/brand-kit/audio/sfx/callout-ding.wav`, `assets/youtube-starter/public/brand-kit/audio/sfx/keyboard-typing.wav`, `assets/youtube-starter/public/brand-kit/audio/sfx/mouse-click.wav`, `assets/youtube-starter/public/brand-kit/audio/sfx/pop-up.wav`, `assets/youtube-starter/public/brand-kit/audio/sfx/progress-ticks.wav`, `assets/youtube-starter/public/brand-kit/audio/sfx/whoosh-transition.wav` | Brand SFX: ding, typing, click, pop, ticks, whoosh. |
| `assets/youtube-starter/public/sfx/riser.wav`, `assets/youtube-starter/public/sfx/impact.wav`, `assets/youtube-starter/public/sfx/swish.wav` | Extra SFX: riser into a payoff, impact on it, swish for zooms and cuts. |

## Workflow

1. **Plan** (gate): the promise, the finished result, 3 to 8 chapters as tasks, the dataset (public with its license, or fictional), the code per chapter, the length (8 to 15 min for one skill, 15 to 30 min for a small project), the thumbnail idea. Show it and wait for approval.
2. **Script** (gate): one segment per take (30 to 120 s), `chapter` on segments that open a chapter, flowing spoken Indonesian, about 135 words per minute at 1.1x. Write it as `src/data/script.json` in a copy of `assets/youtube-starter/` (outside OneDrive), run `python scripts/build_timeline.py`, then build `src/post.tsx` and review stills.
3. **Environment** (gate): ask before installing (JupyterLab venv, Playwright in `capture/`), start JupyterLab with `python scripts/start_jupyterlab.py <workspace> --python <venv python>`, run every cell once, and show the creator the recording plan.
4. **Capture**: dry run headless, check the first-run items in `references/livecoding-capture-guide.md` section 4, then ask and record headed, one clip per coding segment. Check frames at the marks.
5. **Takes**: the creator records one take per segment into the delivery folder's `voiceover/`.
6. **Sync and edit**: `prepare_takes.py`, `denoise.py`, `transcribe.py`, correct `script.json`, `sync_voiceover.py`, `build_timeline.py --alignment src/data/alignment.json`; place captures with `seg()` so outputs land on the words that explain them; review stills again.
7. **Render and deliver**: `npm run render`, `npm run thumbnail`, `verify_sync.py out/tutorial.mp4`, `write_youtube_deliverables.py` to `OneDrive/03. Databro/Contents/YouTube/[YYMMDD] <Judul>/`, `check_text.py`. Report what was checked and what was not.

## Rules

### 1. Ask first, every time
* Never install, start a recording, or act in the creator's accounts without asking. Record headed so the creator watches; headless only for dry runs.
* The default is a local JupyterLab with no account. A signed-in session (Colab, GitHub) needs a dedicated profile the creator signed into by hand and `--confirmed` after their yes for that recording. Never type or read credentials, never click account actions unasked.

### 2. Nothing private on screen
* No API keys, tokens, personal paths, emails, or account details in any frame. Keys come from environment variables and are never printed. The workspace holds only the tutorial's files.

### 3. Real code, real outputs, honest data
* Every number on screen comes from a cell that really ran in the capture. Data is public (license in the description) or fictional and labeled. No fabricated outputs, no real people's photos.

### 4. Databro identity at 16:9
* `#121212` canvas, lavender titles, one lime focus per screen, teal for done or good, Ink & Fill shapes (filled, ink edges, icons inside), lockup top-left and `@databro.id` top-right, captions at Y 940 (white ALL CAPS, up to 6 words), React Icons only.
* Voice and copy: casual Indonesian "bro" tone, "kamu/kita" (never the banned informal pronouns), zero em or en dashes, technical terms in English, story first (why before how).

### 5. Voice like the reels
* One take per segment, denoised, sped up 1.1x with pitch kept, -14 LUFS, captions re-timed by forced alignment and verified on the final MP4.

### 6. YouTube packaging
* Chapters in the description (first at 0:00, at least 3, each at least 10 s), the last 12 s free for end-screen elements, a 1280x720 thumbnail with at most 5 big words, captions also delivered as `captions.srt`.

## Definition of Done

* Plan, script, installs, and every recording session were approved by the creator.
* Captures are 1920x1080 TV-range `yuv420p`, every coding segment was checked at its marks, and nothing private is visible.
* The project type-checks; review stills and the thumbnail were opened and checked.
* `verify_sync.py` printed PASS on `out/tutorial.mp4`; `write_youtube_deliverables.py` reported empty `chapterWarnings` and `dashViolations`; `check_text.py` reported 0 errors.
* The report lists the delivery folder, duration, chapters, the checks that ran, and anything not checked.
