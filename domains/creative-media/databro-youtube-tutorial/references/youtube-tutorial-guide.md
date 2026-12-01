# Databro YouTube Tutorial Guide (16:9, 8 to 30 minutes)

How a Databro YouTube tutorial is planned, recorded, edited and delivered. The video is built from the creator's recorded voiceover (one take per segment, like the reels) laid over live-coding captures of a local JupyterLab, inside the Databro Ink & Fill frame.

**Contents:** 1. Stages and gates · 2. Format and length · 3. Structure · 4. Script and takes · 5. Layout at 16:9 · 6. Thumbnail · 7. Voice and captions · 8. Render, deliver, publish · 9. Checks

---

## 1. Stages and gates

| Stage | Output | Gate |
|---|---|---|
| A. Plan | outline: promise, chapters, what is coded in each, dataset, thumbnail idea | creator approves |
| B. Script | one segment per take (30 to 120 s each), chapters marked, code per segment | creator approves |
| C. Environment | local JupyterLab running, workspace with only the tutorial files, dry run of every cell | creator approves the recording session |
| D. Capture | one capture clip per coding segment (`capture/record.mjs`, headed) | every clip checked (`references/livecoding-capture-guide.md`) |
| E. Takes | the creator records one take per segment | take count = segment count |
| F. Sync + edit | denoise, sync at 1.1x, -14 LUFS, segments cut to the voice, review stills | stills checked |
| G. Render + deliver | `out/tutorial.mp4`, `out/thumbnail.png`, delivery folder | `verify_sync.py` PASS, `chapterWarnings` empty, `check_text.py` 0 errors |

Never start a capture, an install, or anything in the creator's accounts without asking first.

## 2. Format and length

| Content | Length |
|---|---|
| One focused skill (read a CSV and summarize it, one chart type, one SQL join) | 8 to 15 min |
| A small project end to end (clean, analyze, visualize, conclude) | 15 to 30 min |

Pick the length from what must be taught, never pad. Every 60 to 90 seconds something should change on screen: a new cell runs, a chapter card, a zoom to the output, a side note.

## 3. Structure

| Part | Length | Content |
|---|---|---|
| Hook | 15 to 30 s | The finished result first (the chart, the answer), then the promise ("di akhir video kamu bisa ..."). Show the end state in frame 1. |
| Chapters | 2 to 6 min each | Each chapter: goal in one sentence (chapter card) -> live coding -> run -> read the output out loud -> one-line recap on a side note. |
| Recap | 30 to 60 s | What was built, in the order it was built. |
| Outro + end screen | about 15 s | What to try next with the viewer's own data, subscribe, the next video; the last 12 s stay free for YouTube's end-screen elements. |

Chapters are what YouTube shows on the progress bar: name them as tasks ("Baca data", "Bersihkan nilai kosong"), keep the first one at 0:00, at least 3, each at least 10 s.

## 4. Script and takes

* Write the script per **segment**: one segment = one voiceover take = (for coding parts) one capture clip. Segments of 30 to 120 s keep takes easy to record and re-record.
* `src/data/script.json` uses the reel format (`id`, `label`, `transitionIn`, `vo`, `chunks` with cue `key`s) plus `"chapter": "<name>"` on every segment that starts a chapter.
* The voice tells a story even in a tutorial: say why before how, read the output and say what it means, never dictate the code character by character ("kita pakai describe, karena dia langsung ngasih ringkasan tiap kolom").
* Same voice rules as all Databro content: Bahasa Indonesia "bro" tone, "kamu/kita" (never lo/gue), zero em or en dashes, technical terms in English.
* At 1.1x the creator speaks about 135 words per minute: a 10 minute tutorial is about 1,350 spoken words.

## 5. Layout at 16:9 (1920 x 1080)

| Layer | Position |
|---|---|
| Lockup (avatar + Databro) | top 64, left 96 |
| @databro.id | top 64, right 96 |
| Content stage | 1760 x 760 at x 80 / y 140 (`STAGE` in `src/yt-kit.tsx`) |
| Capture frame | cream Ink browser frame, capture shown at 1280 x 704, stage x 0 to 1308 |
| Right column | stage x 1320 to 1760: `ChapterRail` (done teal, current lime, next grey) and `SideNote` pills |
| Captions | Y 940, white ALL CAPS, up to 6 words per chunk |
| End screen | last 12 s: headline, avatar, subscribe pill, two empty slots for YouTube's elements |

Ink & Fill everywhere: filled shapes, ink edges, icons inside shapes, filled pills; lime is the one focus per screen, teal is done or good, lavender is for titles. Use `ChapterCard` to open each chapter.

## 6. Thumbnail (1280 x 720)

* At most 5 big words on 2 or 3 lines, one lime keyword, ALL CAPS teal tag (`LIVE CODING`, `TUTORIAL`).
* The hero is the real result on a laptop (`InkLaptop`): the notebook output, the chart.
* The teal scribble only along the bottom, never behind the title. Avatar and @databro.id small at top left.
* Check it at 320 x 180 (how it appears in search): the title must still read.

## 7. Voice and captions

Same pipeline as the reels: `prepare_takes.py` -> `denoise.py` -> `transcribe.py` -> correct `script.json` (use `score_variants.py` when unsure) -> `sync_voiceover.py` (1.1x, -14 LUFS) -> `build_timeline.py --alignment src/data/alignment.json`. Upload `captions.srt` to YouTube as the Indonesian subtitle track as well; the burned-in captions help the many viewers who watch muted.

## 8. Render, deliver, publish

1. `npm run render` (concurrency 1 by default; a 15 minute tutorial takes a long time, so run it in the background) and `npm run thumbnail`.
2. `<venv python> scripts/verify_sync.py out/tutorial.mp4`: PASS.
3. Write the description body (hook line, what the viewer will build, the dataset and its license, what to watch next), then `python scripts/write_youtube_deliverables.py --dest "<OneDrive>/03. Databro/Contents/YouTube/[YYMMDD] <Judul>" --title "..." --body <body.txt> --slug databro-<topic> --hashtags "#databro #python #jupyter" [--sources <sources.txt>]`. `chapterWarnings` must be empty.
4. `python <skill-dir>/scripts/check_text.py "<delivery folder>" src`: 0 errors.
5. Publishing is the creator's job: hand over the folder and the checklist (title, description with chapters, thumbnail, captions.srt, end screen elements in the last 12 s).

## 9. Checks

- [ ] Plan, script and every capture session were approved by the creator.
- [ ] Every capture clip is 1920 x 1080, `yuv420p`, color range `tv`.
- [ ] No secret, token, personal path, or account detail is visible anywhere in the video.
- [ ] Data is public (license named in the description) or fictional, and all numbers on screen come from cells that really ran.
- [ ] Review stills checked: capture readable, side notes not covering code, captions clear of content.
- [ ] `verify_sync.py` PASS; `chapterWarnings` empty; `check_text.py` 0 errors.
