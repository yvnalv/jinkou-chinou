# databro-brand-motion

Specialized brand motion skill for **Databro Studio (`@databroid`, "Belajar Data Science")**, extending `the-motion-designer`.

## Quick Facts

| Field | Value |
| --- | --- |
| Domain | `creative-media` |
| Type | `specialized` (`extends: the-motion-designer`) |
| Version | `0.11.0` |
| Owner | `@yvnalv` |
| Tags | `databro`, `remotion`, `motion-graphics`, `brand-guidelines`, `tiktok`, `reels`, `data-science` |

## When to use

- Creating TikTok, Instagram Reels, YouTube Shorts, `4:5` Feed, or `16:9` motion videos for **Databro Studio (`@databroid`)**.
- Applying Databro's isolated visual identity and **Standard Base Content Canvas** (`DatabroBaseCanvas`: `#121212` matte charcoal canvas, white text, `#BB86FC` lavender headlines, `#03DAC6` teal and `#C1FF72` lime accents, `#F0ECE2` cream emblem circles, `#D92D20` terminal callouts, left-aligned slide layouts, persistent top-left `Databro / Belajar Data Science` lockup and top-right `@databro.id`, fixed Closed Captions locked at `Y = 1480px`, CapCut transitions, and TikTok SFX/voiceover brand-kit assets).
- Designing Databro carousels, covers (feed and reel), and the CTA end slide in the **Ink & Fill** style from `assets/carousel-starter/`.
- Invoke with `/databro-brand-motion`, or pick Databro in `the-motion-designer`.

## Structure

```text
databro-brand-motion/
├── SKILL.md                                         # Databro visual identity, Base Canvas & choreography rules
├── README.md                                        # Human overview & changelog
├── config/
│   └── skill.yaml                                   # Metadata (type: specialized, extends: the-motion-designer)
├── references/
│   ├── databro-brand-assets-checklist.md            # Tracking checklist for every brand kit asset
│   ├── databro-brand-guidelines.md                  # Pixel-sampled palette, slide layout, icons, Base Canvas presets
│   ├── databro-content-and-voiceover-guide.md       # Archetypes, hooks, voiceover pipeline, fixed CC & SFX choreography
│   ├── databro-ink-fill-style.md                    # Ink & Fill standard: look, cover options + rotation, panel rule, inner slides, CTA, reel covers
│   ├── databro-tables-and-charts.md                 # 6 table styles by content, 15 chart types by question, specs, color jobs
│   ├── databro-video-cover-spec.md                  # Cover for every video: Ink & Fill at 9:16, safe area, rotation, checklist
│   ├── model-agnostic-operating-guide.md            # Operating contract for any model/agent: read order, gates, checks, fallbacks, handoff prompt
│   ├── reel-production-guide.md                     # 9:16 reel end to end: tool setup, script.json, scene design, review, sync, render, verify, deliver
│   └── walkthrough-capture-guide.md                 # Reels from real screen captures: consent, headed Playwright capture, auto-zoom edit, A/B, SFX
├── scripts/
│   └── check_text.py                                # Lint: em/en dashes, lo/lu/loe/gue, caption chunk length (exit 1 on errors)
├── assets/
│   ├── brand-kit/                                   # Standardized brand asset storage folder
│   │   ├── README.md                                # Inventory of where to drop every brand file
│   │   ├── persona/                                 # databro-persona.md (tone, audience & script rules)
│   │   ├── guidelines/                              # databro.tokens.json & pdfs/
│   │   ├── fonts/                                   # Drop .ttf / .otf / .woff2 font files here
│   │   ├── logos/                                   # databro-avatar.jpg & brand logos
│   │   ├── graphics/                                # Step badges, table/terminal/scatter graphics (pre-Ink & Fill)
│   │   ├── references/ink-fill/                     # Approved covers, style covers, inner slides, tables/, charts/, CTA
│   │   └── audio/                                   # sfx/ (6 TikTok .wav files), bgm/, voiceover/talent-samples/ + generated/
│   ├── databro-avatar.jpg                           # Official Databro Studio circular creator avatar
│   ├── databro.brand.starter.ts                     # Isolated databroBrand tokens & DATABRO_CANVAS_PRESETS
│   ├── DatabroBaseCanvas.starter.tsx                # 5-layer reusable Databro Base Content Canvas
│   ├── DatabroLogoLockup.starter.tsx                # Top-left avatar lockup + top-right @databro.id handle
│   ├── DatabroCaptions.starter.tsx                  # Cardless 2-to-4 word ALL-CAPS white CC locked at Y=1480px
│   ├── carousel-starter/                            # Remotion stills project: Ink & Fill kit, Cover (feed + reel), CtaSlide, reference post
│   ├── reel-starter/                                # Remotion 9:16 reel project: reel kit, CTA card, example reel, voiceover denoise/sync + delivery scripts,
│   │                                                #   capture/ (headed Playwright walkthrough kit), src/capture/CaptureView.tsx, A/B variants, extra SFX
│   └── generate_databro_cloned_vo.starter.py        # Per-scene voiceover (cloned or Edge-TTS) + caption timings JSON
└── evals/
    └── evals.json                                   # Trigger & non-trigger evaluation suite
```

## Changelog

### 0.11.1 - 2026-12-01

* Voice sync fixes, found while porting the pipeline to yvnalvworks:
  * `prepare_takes.py` now clears old `s*.wav` and `.orig` files first. A re-prepare after `denoise.py` used to reuse the old `.orig` copy, which is the wrong take.
  * `transcribe.py` skips the `.orig` copies.
  * `sync_voiceover.py` runs ffmpeg with `-nostdin` and one filter thread, and retries a crash. The bundled ffmpeg 7.1 failed intermittently with "Assertion best_input >= 0" while torch was loaded.

### 0.11.0 - 2026-12-01

- **Walkthrough reels from real screen captures** (proven on "Mau Jadi AI Engineer di 2027? Ini Dia 5 GitHub Repo...", 2026-11-30, version A: 10.3% likes and 6.2% saves of views on TikTok in 7 hours, far above the creator's usual reel on TikTok and Instagram). New `references/walkthrough-capture-guide.md` and, in the reel starter, `capture/` (headed Playwright recorder with the Databro cursor, event log, TV-range assembly, example GitHub scenes, contact sheets), `src/capture/CaptureView.tsx` (segments timed to spoken cues, Screen-Studio-style auto-zoom, highlight boxes, click rings), `src/variant.tsx` + `ReelB` (A/B versions of one reel, zoom-through transitions), and `public/sfx/` riser, impact, swish (`scripts/make_sfx.py`).
- **Consent rules** (Rule 12 and the operating contract): ask before every install and every recording session, record headed, signed out by default; the creator's signed-in session only in a profile they signed into by hand and only with `--confirmed` after their yes.
- **Voiceover**: `scripts/denoise.py` removes the steady fan noise (spectral gating, numpy; 9 to 24 dB lower noise floor on the real takes), default speed now **1.1x** (creator preference) and loudness **-14 LUFS** in `sync_voiceover.py`; `scripts/score_variants.py` picks the wording that was actually spoken. The timeline estimate uses 6.9 syllables per second.
- **Delivery**: captioned video only by default (`--with-nocc` adds the no-caption render), `--extra-video` delivers an A/B variant.
- **Covers at 9:16**: no full-length table (it read as a flat purple slab); five grounds in `scene.tsx` (`ShortDesk`, `GroundShadow` + `BookStack`, big hero, `DeskMat`, dark desk) plus `InkLaptop`, `Mug`; `Cover` takes a short custom `title` (for example "Siap jadi / AI Engineer / di 2027?").
- Troubleshooting for the issues hit on the first walkthrough reel: `yuvj420p` clips crash the decoder ("Output changed"), Chrome out of memory at render (`--concurrency=1`), smooth scrolling drifting element positions, 1x frames in headed mode.
- Tested on a clean copy: typecheck (reel and carousel starters), example cover and reel frames byte-identical to 0.10.0, `ReelB` renders, headless capture of a GitHub scene, the `--profile` gate, `denoise.py` and `make_sfx.py` byte-identical to the delivered reel, captioned-only delivery with a variant. Not tested: a granted-session recording (needs the creator).

### 0.10.0 - 2026-11-23

- **Model agnostic**: new Operating Contract in `SKILL.md` and `references/model-agnostic-operating-guide.md` (read order per task, stage gates, scripted checks with pass criteria, fallbacks when an agent cannot view images or run commands, tips for smaller models, a handoff prompt), so Claude, Gemini in Google Antigravity, or any other agent produce the same result.
- **Reel starter** `assets/reel-starter/`: the tooling of "Gate KAI Kenal Wajah Kamu, Gimana Caranya?" made generic and bundled (it used to live only in old project folders). Generic `Reel.tsx` + `post.tsx` pattern, reel kit (`kit.tsx`: Pop, SceneTitle, Pill, Card, Arrow, FaceIllo, ScanBrackets, PixelGrid, Rail), the 9:16 CTA card from the brand assets, base canvas with an `overlay` slot, the approved example reel, and scripts: `prepare_takes.py`, `transcribe.py`, `sync_voiceover.py`, `build_timeline.py`, `verify_sync.py` (exit 0 only on PASS), `stills.mjs`, `write_deliverables.py`. Tool paths come from `--flags` or `DATABRO_WHISPER`, `DATABRO_WHISPER_MODEL`, `DATABRO_ALIGN_MODEL`; ffmpeg is found automatically.
- `references/reel-production-guide.md`: stages and gates, one-time tool setup, `script.json` format, scene design at 9:16 (stage 900x1180, rail, people as geometric illustrations, real data), visual review checklist, sync, render, verify, deliver, troubleshooting.
- `scripts/check_text.py`: deterministic lint for em / en dashes, banned pronouns, and caption chunk length.
- Tested on 2026-11-23: a clean copy of the reel starter type-checks and renders the example cover byte-identical to the approved one; on the real recorded takes the pipeline reproduced the approved `alignment.json` byte for byte, `verify_sync.py` printed PASS (mean offset 0.010 s), and `write_deliverables.py` reproduced the delivered scene breakdown and SRT. Not tested: a fresh machine setup (venv, aligner download, whisper install) and a full render from the clean copy.

### 0.9.0 - 2026-11-22

- **Panel rule** (approved): fill always, panels only for objects. Covers stay the full ink scene; on inner slides cards are only for real objects (result lists, code windows, number cards, quotes, fact callouts) and diagrams sit directly on the dark canvas. Inner references 02 to 05 re-rendered with the rule.
- **Tables**: six approved styles picked by content (A Grid default, B Tile for a versus with a winner, C Paper as an object, D DataFrame, E Metric, F Check matrix), always a real grid with a filled header. New `src/tables.tsx`, `src/ref-tables.tsx`, references `ink-fill/tables/`.
- **Charts**: fifteen chart types picked by the question (line, area, column, ranking, grouped, 100% segmented, donut, histogram, box plot, scatter + trend, correlation heatmap, confusion matrix, distribution curve, ROC/PR, stat tiles), built with the dataviz method at post scale; palette validated against `#121212` (teal/lavender CVD dE 15, normal dE 28; brand lightness accepted with secondary encoding). New `src/charts.tsx`, `src/ref-charts.tsx`, references `ink-fill/charts/`, guide `references/databro-tables-and-charts.md`.
- A clean copy of the starter renders all 32 compositions; the 28 inner, table and chart slides are pixel-identical to the approved renders.

### 0.8.0 - 2026-11-22

- New visual standard **Ink & Fill** (`references/databro-ink-fill-style.md`), approved on "Apa itu Vector Database?": every visual is a filled shape with a thick ink edge and a slight hand-drawn wobble, icons inside shapes, filled pills for labels, never outline-only shapes on black.
- Cover (carousel slide 1 and every reel / video cover): outlined teal tag, lavender topic + cream title, subline, Ink & Fill scene on the user's hand-made teal scribble asset. Two options rotate: **A Scene** (everyday object showing the topic's UI) and **B Board** (core idea drawn on a cream board); `content-spec.json` records `coverType` so the next post uses the other one.
- Fixed CTA end slide built from the user's assets (glitch chevrons, glowing avatar ring, neon grid floor); only the headline changes per topic.
- New `assets/carousel-starter/`: tested Remotion stills project with `theme.tsx`, `ink.tsx`, `scene.tsx`, `cover.tsx` (feed 1080x1350 and reel 1080x1920), `cta.tsx`, the reference post, brand assets, and `scripts/render.mjs`. A clean copy renders the reference post with slides 2 to 8 pixel-identical to the approved renders.
- References replaced by `assets/brand-kit/references/ink-fill/` (approved covers, the user's published style covers, inner slides, CTA). Removed the outline-style carousel references, slide screenshots, the matplotlib renderers (`scripts/render_carousel*.py`), and `DatabroVideoCover.starter.tsx` (superseded by `Cover format="reel"`).
- `references/databro-video-cover-spec.md` rewritten for Ink & Fill 9:16 covers; guidelines, checklist, and tokens (`inkFill`) updated.

### 0.7.0 - 2026-11-13

- Creator voiceover speed preference: recorded voice is sped up **1.2x** by default (range 1.1x to 1.2x) with ffmpeg `atempo`, which keeps the pitch; the creator's natural ~123 wpm becomes ~148 wpm. Added to Rule 7 and the Definition of Done.
- `references/databro-content-and-voiceover-guide.md` section 10 documents the recorded-voiceover sync workflow used on "Gimana Token AI Dihitung?": one take per scene, Whisper only for the words, hand-corrected transcript, MMS forced alignment, silence trim and long-pause tightening, `atempo` + `loudnorm`, re-timing, and verification on the final MP4 (mean caption offset 0.03 s on that reel).

### 0.6.0 - 2026-11-13

- Scripts are stories now, never stiff word-by-word fact lists: Rule 6 adds the storytelling rule (hook of 9 words or fewer in the first 2 to 3 seconds, Setup -> Discovery -> Payoff -> Takeaway + CTA, flowing 10 to 22 word sentences), and the Definition of Done checks it.
- `references/databro-content-and-voiceover-guide.md` gains a Storytelling Script section (arc, rhythm at the measured 125 wpm talent pace, AI-ish patterns to avoid, stiff-vs-story example) and cuts Closed Caption chunks at breath groups.
- `assets/brand-kit/persona/databro-persona.md`: replaced the stiff "Langkah pertama / Kedua / Ketiga" transitions and the "Semoga bermanfaat" sign-off with hook examples, story-telling rules, and a conversational CTA. `references/databro-brand-guidelines.md` wording bullets updated to match.

### 0.5.0 - 2026-11-12

- New rule 8, Every Video Ships a Cover: every Reels, TikTok, Shorts, feed video, or YouTube deliverable now also gets a dedicated `cover.png` at the video's size (never a grabbed frame). The cover concept is part of the storyboard review, and the Definition of Done checks it.
- Added `references/databro-video-cover-spec.md` (sizes per aspect ratio, 9:16 layout, safe area Y 380 to 1500 for the 3:4 profile grid and 4:5 feed preview, Question / Diagram / Versus / Code card cover types, checklist).
- Added `assets/DatabroVideoCover.starter.tsx`, tested by rebuilding the "Apa itu AI Engineering?" reel cover on it (pixel-identical render).
- Description and workflow line now mention the cover. Fixed the stale version in Quick Facts.

### 0.4.2 - 2026-11-11

- Added Mandatory Gate: explicit rule banning unrequested image/video generation ("Jangan buat atau generate design konten image jika tidak diminta, atau tanya terlebih dahulu").
- Integrated the Full Spectrum Audience rule: visuals and storyboards must cater to zero-background beginners and senior engineers simultaneously.
- Codified Databro 5 Project Principles (Simplicity First, Data-Driven, Practical Use Case, Educational Value, Visual Clarity) into motion layouts.
- Enforced strict editorial constraint: ban on tragedy/negative news hooks; viral hooks must be positive or neutral.
- Updated version to 0.4.2 across skill manifest and guidelines.

### 0.4.1 - 2026-11-10

- Voiceover generator: a sentence-ending word after a full 4-word caption chunk now borrows the previous chunk's last word instead of joining the next sentence (fixes chunks like `SKILL. SIMPELNYA GINI, BRO`). Only sentence endings (`.?!`) block the borrow; breath commas do not. Found while producing the "Apa itu Skill dalam Agentic AI?" video.

### 0.4.0 - 2026-11-10

- Re-sampled every brand color from the 13 official carousel slides and made them canonical across SKILL.md, references, `databro.tokens.json`, and `databro.brand.starter.ts`: lavender `#BB86FC` (was `#B487EC`), teal `#03DAC6` (was `#02DAC5`), lime `#C1FF72` (was `#BFFF72` / `#BEF96E`), coral `#FF5757` (was `#E95F62`), body text and captions `#FFFFFF` (was `#FAF9F5`), wordmark and handle cream `#F2EFEB` (was `#A3A3A3`), emblem cream `#F0ECE2` (was `#F2EBE1` in places), canvas `#121212` (was `#111111` in places).
- Replaced the guessed code-card palette with the GitHub Dark values seen on the slides (`#24292E`, `#F97583`, `#FFAB70`, `#79B8FF`, `#6A737D`, `#E1E4E8`). Dropped the separate validation violet; `accentViolet` is now a deprecated alias of the lavender. Added table, quote, and `textBrand` tokens.
- `DatabroBaseCanvas` now actually renders the top-right `@databro.id` handle (new `DatabroSocialHandle`), and lays scenes out left-aligned like the carousels instead of centered.
- Unified the content archetypes into five keys used everywhere: `code-walkthrough`, `concept-theory`, `tool-listicle` (new), `launch-showcase`, `opinion-editorial`.
- Fixed React Icons names that no longer exist (`LuCode2` -> `LuCodeXml`, `LuAlertTriangle` -> `LuTriangleAlert`, `LuAlertCircle` -> `LuCircleAlert`), verified against `react-icons@5.7.0`, and added a name check rule.
- Settled conflicting values: Edge-TTS `pitch -4Hz`, `rate -2%`; BGM volume `0.08`; outro hold 24 frames; mono font `JetBrains Mono` first.
- Rewrote the voiceover generator: CLI with `--help`, standard-library ElevenLabs call that requires a cloned `DATABRO_VOICE_ID` (no silent stock voice), and Edge-TTS word timings that produce ready 2-4 word caption chunks in the original spelling.
- Removed the dependency on another skill's validator file from the Definition of Done; converted absolute `file:///` links in the checklist to relative links; removed the launch-reel "ambient glow" that contradicted the no-glow rule.

### 0.3.0 (2026-11-09)

- Mandated React Icons (`react-icons/lu`, `tb`, `fi`, `fa6`) as strict source of truth for vector icons, banning AI clipart and emojis.
- Implemented absolute ban on em-dashes across all writing, video text, and Closed Captions.
- Calibrated baritone voiceover matching authentic human talent master audio (measured F0 = 86 Hz, pitch: -4Hz, rate: -2%).
- Extracted exact brand color hex codes from authentic Databro carousel slides: `#121212` matte charcoal, `#FAF9F5` warm cream, `#B487EC` lavender question headers, `#02DAC5` cyan, and `#24292D` code card.
- Added persistent top-right `@databro.id` handle to the Standard Base Content Canvas.

### 0.2.0 — 2026-11-09

- Added the standardized `assets/brand-kit/` folder hierarchy (`guidelines/`, `fonts/`, `logos/`, `graphics/`, `references/`, `audio/sfx/`, `audio/bgm/`, `audio/voiceover/talent-samples/`, `audio/voiceover/generated/`) with pre-populated TikTok `.wav` SFX (`keyboard-typing`, `pop-up`, `whoosh-transition`, `mouse-click`, `progress-ticks`, `callout-ding`) and ambient BGM.
- Added `assets/DatabroBaseCanvas.starter.tsx` and multi-platform `DATABRO_CANVAS_PRESETS` (`'9:16'`, `'4:5'`, `'1:1'`, `'16:9'`) in `assets/databro.brand.starter.ts` so the top-left `Databro` lockup (`top: 108px, left: 100px` on `9:16`) animates only once at `frame 0..12` and Closed Captions stay locked at `Y = 1480px` with zero vertical bounce across CapCut scene transitions.
- Added `references/databro-content-and-voiceover-guide.md` and `assets/brand-kit/audio/voiceover/talent-samples/VOICE_RECORDING_GUIDE.md` detailing talent voice recording specs, Indonesian/English calibration scripts, AI voice cloning, and prompt templates.

### 0.1.0 — 2026-11-09

- Initial release of `databro-brand-motion` extending `the-motion-designer`.
- Extracted Databro Studio (`@databroid`) brand tokens (`#111111`, `#BFFF72`, `#F2EBE1`, `#D92D20`), top-left avatar lockup (`databro-avatar.jpg` + `Databro / Belajar Data Science`), centered Emblem Circle and Command Prompt Callout scene archetypes, and cardless 2–4 word uppercase Closed Captions.
