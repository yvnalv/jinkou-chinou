---
name: databro-brand-motion
description: "Databro Studio (@databroid / @databro.id) brand motion skill extending the-motion-designer. Applies Databro's identity to Remotion videos, 4:5 carousels, and covers: #121212 canvas, #BB86FC lavender headlines, #03DAC6 teal and #C1FF72 lime accents, the Ink & Fill standard (filled shapes, thick ink edges, hand-drawn wobble, icons inside shapes, the hand-made teal scribble backdrop), rotating cover options with 9:16 grounds, a fixed asset-based CTA, tested carousel and reel starters with recorded-voiceover sync (denoise, 1.1x, -14 LUFS), and walkthrough reels from real screen captures: headed Playwright recording of websites (signed out, or the creator's granted session only after asking), auto-zoom on clicks, highlights and callouts on the spoken words, A/B variants. React Icons, lockup and @databro.id, captions at Y=1480px, zero em-dashes. Every video ships a cover. Use when the user selects Databro in the-motion-designer or invokes /databro-brand-motion. Never mix with GLM or other brands."
metadata:
  version: 0.11.0
---

# Databro Brand Motion : `@databroid` Visual Identity and Base Content Canvas

Specialized brand skill extending **`the-motion-designer`** exclusively for **Databro Studio (`@databroid` / `@databro.id` : "Belajar Data Science")**.

This skill isolates all Databro brand guidelines, colors, typography, logo lockups, sound effects, voiceover samples, and **Standard Base Content Canvas** presets (`9:16`, `4:5`, `1:1`, `16:9`) so they never contaminate `the-motion-designer` or any other brand skill (such as `GLM`).

> [!WARNING]
> **CRITICAL GATE (Jangan Generate Design Image/Video Tanpa Diminta):**
> **Jangan buat atau generate design konten image jika tidak diminta, atau tanya terlebih dahulu.**
> Selalu susun konsep, storyboard, atau script teks terlebih dahulu dan konfirmasikan ke user sebelum merender slide image, Canva design, atau video Remotion.

```text
Confirm Topic & Archetype -> Plan Storyboard/Script + Cover (Ink & Fill, rotated option) -> Review with User -> Build (carousel-starter or reel-starter) -> Render + Inspect -> Run checks -> Deliver
```

## Operating Contract (any model, any agent)

This skill must give the same result in Claude Code, Google Antigravity, or any other agent, with any capable model. Before anything else, read `references/model-agnostic-operating-guide.md` and follow it literally:

1. Read `SKILL.md` and the references in the guide's read order for your task; do not work from memory.
2. Stop for the user's approval at every gate (plan, storyboard, review stills) before rendering.
3. Start from `assets/carousel-starter/` or `assets/reel-starter/` and copy the approved example's patterns; no new libraries, fonts, colors, or layouts.
4. Run every scripted check (`scripts/check_text.py`, typecheck, `verify_sync.py` for reels) and report the actual output.
5. Open every rendered image; if your agent cannot view images, ask the user to review before continuing.
6. Report what passed and what was not checked.
7. Ask before every install and before every capture session; record the creator's signed-in session only with their yes for that recording (`references/walkthrough-capture-guide.md`, section 2).

---

## Databro Mission & Brand Foundations

Databro adalah platform edukasi dan eksplorasi data science untuk membantu masyarakat Indonesia memahami data, teknologi, dan AI secara praktis, aplikatif, dan relatable.

### 5 Project Principles in Motion Design
1. **Simplicity First**: Layout panggung harus bersih dan langsung dipahami dalam 3 detik pertama.
2. **Data-Driven**: Tampilkan data, kurva, atau metrik riil (bukan grafik fiktif).
3. **Practical Use Case**: Visualisasikan studi kasus nyata (fintech, e-commerce, terminal output asli).
4. **Educational Value**: Setiap scene memberikan satu insight konkret yang bernilai.
5. **Visual Clarity**: Visualisasi data harus tajam, elegan, flat matte, dan bebas dari elemen dekorasi neon/glowing berlebihan.

### Audience : The Full Spectrum Rule
Setiap video atau slide Databro dikonsumsi bersamaan oleh pemula dan engineer senior:
- **Pendekatan visual ramah**: Tidak mengintimidasi, teks hook relatable, istilah teknis didefinisikan dengan bahasa sederhana.
- **Kedalaman teknis terjaga**: Kode yang ditampilkan adalah kode valid, arsitektur yang digambarkan sesuai standar industri, dan metrik akurat.
- **Editorial Constraint**: Dilarang keras memakai berita duka/tragedi/isu emosional negatif sebagai hook motion video. Gunakan hook positif atau netral yang terhubung organik ke data science.

---

## When to Use

* Generating TikTok, Instagram Reels, YouTube Shorts, `4:5` Feed, or `16:9` educational data science / AI motion videos for **Databro Studio (`@databroid`)**.
* Designing Databro `4:5` carousels (covers, inner slides, CTA end slide) and reel / video covers in the **Ink & Fill** style.
* Building a Databro reel with the creator's recorded voiceover from `assets/reel-starter/` (denoise, sync, render, verify, deliver).
* Building a **walkthrough reel from real screen captures** (a search typed live, a repo or site opened, the camera zooming to the proof, highlights and callouts on the spoken words), including an A/B pair of reels from one voiceover: `references/walkthrough-capture-guide.md` and `assets/reel-starter/capture/`.
* When the user selects **Databro** during Step 1 of `the-motion-designer`'s Pre-Generation Option Wizard or invokes `/databro-brand-motion`.

Do not use it for: any non-Databro brand (such as GLM or neutral client projects), or generating designs without user request.

---

## Bundled Resources

Paths are relative to this skill's base directory.

| File | Open it when |
|---|---|
| `assets/DatabroBaseCanvas.starter.tsx` | Standard 5-layer Base Content Canvas preset component across aspect ratios. |
| `assets/DatabroCaptions.starter.tsx` | Cardless ALL-CAPS Closed Captions locked at Y = 1480px on 9:16. |
| `assets/DatabroLogoLockup.starter.tsx` | Persistent top-left Databro avatar lockup animating only on frame 0..12. |
| `assets/brand-kit/README.md` | Directory overview for the standardized Databro brand kit assets. |
| `assets/brand-kit/audio/bgm/bgm-ambient.wav` | Warm ambient synth pad background music loop. |
| `assets/brand-kit/audio/sfx/callout-ding.wav` | Subtle harmonic chime SFX for red callout borders. |
| `assets/brand-kit/audio/sfx/keyboard-typing.wav` | Mechanical keyboard typing SFX for typewriter text and code. |
| `assets/brand-kit/audio/sfx/mouse-click.wav` | Crisp UI mouse click SFX for buttons and interactions. |
| `assets/brand-kit/audio/sfx/pop-up.wav` | CapCut bubble pop SFX for cream emblems and window entries. |
| `assets/brand-kit/audio/sfx/progress-ticks.wav` | Rapid digital tick SFX while progress bars fill. |
| `assets/brand-kit/audio/sfx/whoosh-transition.wav` | Smooth air whoosh SFX for slide and zoom transitions. |
| `assets/brand-kit/audio/voiceover/generated/README.md` | Output directory for generated voiceover audio and timestamp files. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 12.m4a` | Raw talent reference voice recording take 12. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 13.m4a` | Raw talent reference voice recording take 13. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 14.m4a` | Raw talent reference voice recording take 14. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 15.m4a` | Raw talent reference voice recording take 15. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 16.m4a` | Raw talent reference voice recording take 16. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 17.m4a` | Raw talent reference voice recording take 17. |
| `assets/brand-kit/audio/voiceover/talent-samples/Gang Haji Nasim 18.m4a` | Raw talent reference voice recording take 18. |
| `assets/brand-kit/audio/voiceover/talent-samples/VOICE_RECORDING_GUIDE.md` | Talent voice recording instructions, F0 = 86Hz specs, and calibration scripts. |
| `assets/brand-kit/audio/voiceover/talent-samples/databro-talent-master-calibration.mp3` | Merged 192kbps MP3 calibration audio for cloud voice cloning. |
| `assets/brand-kit/audio/voiceover/talent-samples/databro-talent-master-calibration.wav` | Master uncompressed 48kHz mono PCM talent reference audio (03:18.45). |
| `assets/brand-kit/fonts/README.md` | Directory for custom brand typography files (.ttf, .otf, .woff2). |
| `assets/brand-kit/graphics/1.png` | Numbered step 1 badge icon graphic. |
| `assets/brand-kit/graphics/2.png` | Numbered step 2 badge icon graphic. |
| `assets/brand-kit/graphics/3.png` | Numbered step 3 badge icon graphic. |
| `assets/brand-kit/graphics/README.md` | Storage directory for emblems, step badges, and frame overlays. |
| `assets/brand-kit/graphics/Table.png` | Reference data table illustration graphic. |
| `assets/brand-kit/graphics/Untitled design (1).png` | Scatter plot and regression trendline design asset. |
| `assets/brand-kit/graphics/Untitled design.png` | Slide graphic layout reference asset. |
| `assets/brand-kit/graphics/output 2.png` | Terminal CLI output card reference 2. |
| `assets/brand-kit/graphics/output.png` | Terminal CLI output card reference 1. |
| `assets/brand-kit/guidelines/databro.tokens.json` | Machine-readable color hex tokens, typography, and canvas presets. |
| `assets/brand-kit/guidelines/pdfs/README.md` | Storage directory for brand book PDF documents. |
| `assets/brand-kit/logos/DATABRO-01-rev-yvnalv-(Circle).png` | High-resolution circular Databro emblem mark. |
| `assets/brand-kit/logos/DATABRO-01-rev-yvnalv-(White)-Landscape.png` | High-resolution landscape white Databro wordmark. |
| `assets/brand-kit/logos/DATABRO-01-rev-yvnalv-(White).png` | High-resolution white Databro brandmark. |
| `assets/brand-kit/logos/Databro-Logo.png` | Horizontal Databro brandmark logo. |
| `assets/brand-kit/logos/README.md` | Directory for official Databro logos and brandmarks. |
| `assets/brand-kit/logos/databro-avatar.jpg` | Official circular warm cream illustrated Databro avatar. |
| `assets/brand-kit/persona/README.md` | Directory for brand persona and tone documentation. |
| `assets/brand-kit/persona/databro-persona.md` | Official Databro Studio brand voice, persona, and wording rules. |
| `assets/brand-kit/references/README.md` | Index of the Ink & Fill references (the only visual source of truth). |
| `assets/brand-kit/references/ink-fill/covers/option-a-scene.jpg` | Approved cover Option A (scene: phone + headphones). Compare every Option A cover with it. |
| `assets/brand-kit/references/ink-fill/covers/option-b-board.jpg` | Approved cover Option B (board with the core idea). Compare every Option B cover with it. |
| `assets/brand-kit/references/ink-fill/covers/reel-cover-option-a.jpg` | Approved 9:16 reel cover (Option A). |
| `assets/brand-kit/references/ink-fill/style/published-heatmap-cover.jpg` | User's published cover: filled heatmap card illustration. |
| `assets/brand-kit/references/ink-fill/style/published-boxplot-cover.jpg` | User's published cover: filled hand-drawn box plots. |
| `assets/brand-kit/references/ink-fill/style/published-study-case-cover.jpg` | User's published cover: outlined tag, ink scene on the teal scribble. |
| `assets/brand-kit/references/ink-fill/inner/02-object-cards-tile-table.jpg` | Inner slide pattern: query card, two cream result cards (objects), Tile table. |
| `assets/brand-kit/references/ink-fill/inner/03-map-on-canvas.jpg` | Inner slide pattern: map on the canvas (no panel), code window, lime fact card. |
| `assets/brand-kit/references/ink-fill/inner/04-angle-diagrams-number-cards.jpg` | Inner slide pattern: angle diagrams on the canvas, number cards. |
| `assets/brand-kit/references/ink-fill/inner/05-layers-on-canvas.jpg` | Inner slide pattern: layers on the canvas with lime path, contrast cards, fact card. |
| `assets/brand-kit/references/ink-fill/tables/a-grid.jpg` | Table style A (grid): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/tables/b-tile.jpg` | Table style B (tile): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/tables/c-paper.jpg` | Table style C (paper): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/tables/d-dataframe.jpg` | Table style D (dataframe): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/tables/e-metric.jpg` | Table style E (metric): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/tables/f-check-matrix.jpg` | Table style F (check matrix): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/01-line.jpg` | Chart 01 (line): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/02-area.jpg` | Chart 02 (area): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/03-column.jpg` | Chart 03 (column): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/04-ranking.jpg` | Chart 04 (ranking): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/05-grouped-column.jpg` | Chart 05 (grouped column): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/06-segmented-100.jpg` | Chart 06 (segmented 100): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/07-donut.jpg` | Chart 07 (donut): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/08-histogram.jpg` | Chart 08 (histogram): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/09-box-plot.jpg` | Chart 09 (box plot): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/10-scatter-trend.jpg` | Chart 10 (scatter trend): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/11-correlation-heatmap.jpg` | Chart 11 (correlation heatmap): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/12-confusion-matrix.jpg` | Chart 12 (confusion matrix): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/13-distribution-curve.jpg` | Chart 13 (distribution curve): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/14-roc-pr-curve.jpg` | Chart 14 (roc pr curve): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/charts/15-stat-tiles.jpg` | Chart 15 (stat tiles): when to use and spec, see `references/databro-tables-and-charts.md`. |
| `assets/brand-kit/references/ink-fill/inner/06-code-window.jpg` | Inner slide pattern: code window, explained-token pills, alternative pills. |
| `assets/brand-kit/references/ink-fill/inner/07-takeaways-quote.jpg` | Inner slide pattern: lime number badges, quote card. |
| `assets/brand-kit/references/ink-fill/cta/cta-reference.jpg` | The user's CTA end slide reference. |
| `assets/brand-kit/references/ink-fill/cta/cta-example.jpg` | CTA end slide built with the starter. |
| `assets/carousel-starter/README.md` | Open before building any carousel or cover: how to copy, write `src/post.tsx`, register, render. |
| `assets/carousel-starter/package.json` | Pinned Remotion 4.0.542, React 18.3.1, react-icons 5.4.0; `typecheck`, `render`, `studio` scripts. |
| `assets/carousel-starter/tsconfig.json` | TypeScript config. |
| `assets/carousel-starter/remotion.config.ts` | PNG stills, overwrite output. |
| `assets/carousel-starter/scripts/render.mjs` | Bundles once and renders compositions at 2.5x to `out/<id>.png`. |
| `assets/carousel-starter/src/index.ts` | Entry point. |
| `assets/carousel-starter/src/Root.tsx` | Registers `Slide01`..`SlideNN` (1080x1350) and `ReelCover` (1080x1920). |
| `assets/carousel-starter/src/theme.tsx` | Tokens, fonts, `Lockup`, `Slide`, `Headline`, `Body`, `Hi`. |
| `assets/carousel-starter/src/ink.tsx` | Ink & Fill kit: wobble filters, scribble backdrop, `InkCard`, `InkPill`, `InkDot`, `InkTile`, `InkBadge`, `InkNote`, `InkCodeWindow`. |
| `assets/carousel-starter/src/scene.tsx` | Cover scene pieces: `InkTable`, `InkPhone`, `InkBoard`, `Headphones`, `FloatNote`, `Sparkle`, and the 9:16 grounds `ShortDesk`, `DeskMat`, `GroundShadow`, `BookStack`, `Mug` with the `InkLaptop` hero. |
| `assets/carousel-starter/src/cover.tsx` | `Cover` template: tag, lavender topic, cream lines (or a custom `title`), subline, scene; `format` feed or reel. |
| `assets/carousel-starter/src/cta.tsx` | `CtaSlide`: fixed CTA end slide, headline prop only. |
| `assets/carousel-starter/src/tables.tsx` | Six table components (Grid, Tile, Paper, DataFrame, Metric, Check matrix). |
| `assets/carousel-starter/src/charts.tsx` | Chart kit for fifteen chart types with post-scale specs, color jobs, `pearson()`, `rocAuc()`. |
| `assets/carousel-starter/src/ref-tables.tsx` | Table reference sheets (stills `TableA`..`TableF`). |
| `assets/carousel-starter/src/ref-charts.tsx` | Chart reference sheets (stills `Chart01`..`Chart15`). |
| `assets/carousel-starter/src/example-vector-database.tsx` | Approved reference post: cover Options A and B, inner slides 2 to 7, CTA. Copy patterns from it. |
| `assets/carousel-starter/public/databro-avatar.jpg` | Avatar for the lockup. |
| `assets/carousel-starter/public/teal-scribble.png` | Hand-made teal scribble backdrop for cover scenes (brand asset, never redrawn). |
| `assets/carousel-starter/public/cta-chevrons.png` | CTA overlay: glitch chevrons (positioned, transparent). |
| `assets/carousel-starter/public/cta-avatar-glow.png` | CTA overlay: avatar in the cyan-to-magenta glow ring (positioned, transparent). |
| `assets/carousel-starter/public/cta-grid.png` | CTA overlay: neon grid floor (positioned, transparent). |
| `assets/reel-starter/README.md` | Open before building any reel: how to copy the project, write `script.json` and `src/post.tsx`, sync the voiceover, render, verify, and deliver. |
| `assets/reel-starter/package.json` | Pinned Remotion 4.0.542 (with transitions), React 18.3.1, react-icons 5.4.0; `timeline`, `typecheck`, `stills`, `cover`, `render`, `render:nocc` scripts. |
| `assets/reel-starter/tsconfig.json` | TypeScript config. |
| `assets/reel-starter/remotion.config.ts` | JPEG frames, overwrite output. |
| `assets/reel-starter/src/index.ts` | Entry point. |
| `assets/reel-starter/src/Root.tsx` | Registers `Reel` (version A), `ReelNoCC`, `ReelB` (version B of an A/B test) at 1080x1920 and the `ReelCover` still. |
| `assets/reel-starter/src/fonts.ts` | Caption and lockup fonts. |
| `assets/reel-starter/src/Reel.tsx` | Generic reel: base canvas, TransitionSeries of the post's scenes, voiceover clips, SFX, CTA overlay; `variant` A/B (B uses zoom-through transitions). Not edited per post. |
| `assets/reel-starter/src/variant.tsx` | `VariantContext`, `useVariant()` and the `zoomThrough()` transition for A/B versions of one reel. |
| `assets/reel-starter/src/capture/CaptureView.tsx` | Real-capture player: `seg(f0, f1, t0, t1)` segments, auto-zoom from the event log, click rings, `MarkBox`, `frameAtClipTime()`; see `references/walkthrough-capture-guide.md` section 7. |
| `assets/reel-starter/src/post.tsx` | The reel being built (`SCENES`, `sfx`, `CTA_HEADLINE`, `CTA_DISCLAIMER`, `PostCover`); re-exports the example until replaced. |
| `assets/reel-starter/src/example-face-recognition.tsx` | Approved reference reel (Studi Kasus, 9 scenes, rail, topic illustration, SFX, Option A reel cover). Copy patterns from it. |
| `assets/reel-starter/src/kit.tsx` | Reel kit: `Pop`, `SceneTitle`, `Lime`, `Pill`, `Card`, `Arrow`, `FaceIllo` (geometric person), `ScanBrackets`, `PixelGrid`, `Rail`, motion hooks. |
| `assets/reel-starter/src/cta-reel.tsx` | `CtaCard`: the fixed CTA end card at 9:16 from the three brand assets. |
| `assets/reel-starter/src/timeline.ts` | Timeline types and `cue(sceneId, key)` for reveals on spoken words. |
| `assets/reel-starter/src/theme.tsx` | Same tokens, fonts and text components as the carousel starter. |
| `assets/reel-starter/src/ink.tsx` | Same Ink & Fill kit as the carousel starter. |
| `assets/reel-starter/src/scene.tsx` | Same cover scene pieces as the carousel starter (including the 9:16 grounds). |
| `assets/reel-starter/src/cover.tsx` | Same `Cover` template; reels use `format="reel"` and often a short custom `title`. |
| `assets/reel-starter/src/brand/DatabroBaseCanvas.tsx` | Base canvas with the full-frame `overlay` slot used by the CTA card. |
| `assets/reel-starter/src/brand/DatabroCaptions.tsx` | Captions locked at Y 1480. |
| `assets/reel-starter/src/brand/DatabroLogoLockup.tsx` | Lockup top-left and `@databro.id` top-right. |
| `assets/reel-starter/src/brand/databro.brand.ts` | `databroBrand` tokens and canvas presets (9:16 stage 900x1180 at x 90 / y 250). |
| `assets/reel-starter/src/data/script.json` | Example scenes and caption chunks with cue keys. |
| `assets/reel-starter/src/data/timeline.json` | Example timeline in estimate mode (no voice), so a fresh copy renders. |
| `assets/reel-starter/src/data/visual.json` | Example data (real PCA eigenfaces, illustration face grid). |
| `assets/reel-starter/scripts/media.py` | Shared helpers: ffmpeg lookup (Remotion's bundled ffmpeg first), WAV peak and length. |
| `assets/reel-starter/scripts/prepare_takes.py` | `python scripts/prepare_takes.py "<voiceover folder>"`: orders takes by file number, skips false starts, writes `vo/raw/` and `vo/takes.json`. |
| `assets/reel-starter/scripts/transcribe.py` | `python scripts/transcribe.py`: whisper.cpp text per take (words only, never timing). |
| `assets/reel-starter/scripts/indo_text.py` | Spoken spelling of numbers and terms for alignment (`_SAY` map). |
| `assets/reel-starter/scripts/denoise.py` | `<venv python> scripts/denoise.py`: removes steady fan / AC noise from the prepared takes (spectral gating), keeps originals, prints the noise floor before and after; run after `prepare_takes.py`. |
| `assets/reel-starter/scripts/score_variants.py` | `<venv python> scripts/score_variants.py variants.json`: which wording was actually spoken in a take (forced-alignment score). |
| `assets/reel-starter/scripts/sync_voiceover.py` | `<venv python> scripts/sync_voiceover.py`: forced alignment, pause trim, 1.1x (`--speed`), -14 LUFS (`--lufs`), `alignment.json`. |
| `assets/reel-starter/scripts/build_timeline.py` | `python scripts/build_timeline.py [--alignment src/data/alignment.json]`: scene, cue and caption frames. |
| `assets/reel-starter/scripts/verify_sync.py` | `<venv python> scripts/verify_sync.py out/reel.mp4`: caption offsets on the final MP4; exit 0 only on PASS. |
| `assets/reel-starter/scripts/stills.mjs` | `node scripts/stills.mjs [frames]`: cover plus one review frame per scene into `out/review/`. |
| `assets/reel-starter/scripts/review.mjs` | `node scripts/review.mjs [A] [B]`: cover plus two review frames per scene for each A/B variant. |
| `assets/reel-starter/scripts/make_sfx.py` | `<venv python> scripts/make_sfx.py`: regenerates the riser, impact and swish SFX (deterministic). |
| `assets/reel-starter/scripts/write_deliverables.py` | Copies the captioned render (`--with-nocc` adds the no-caption one, `--extra-video NAME=out/file.mp4` an A/B variant) and writes `caption.txt`, `voiceover-script.md`, `reels-script.txt`, `content-spec.json`, `captions.srt` to the delivery folder. |
| `assets/reel-starter/capture/package.json` | The capture kit's own npm project (Playwright 1.65.1 pinned); `npm install` here, never in a shared `node_modules`. |
| `assets/reel-starter/capture/record.mjs` | `node record.mjs <scene ids>`: headed recording per scene (frames, `events.json`, MP4); `--headless` dry runs; `--login --profile <dir>` lets the creator sign in by hand; `--profile <dir> --confirmed` records the granted session. |
| `assets/reel-starter/capture/director.mjs` | Cursor, typing, clicks, eased scrolls, text selection, marks and the event log; injects the Databro cursor and click ripple. |
| `assets/reel-starter/capture/scenes.mjs` | Example scenes (GitHub search, open repo, stars, README marks, Code button) and helpers to copy per reel. |
| `assets/reel-starter/capture/assemble.mjs` | `node assemble.mjs <ids>`: frames to a 30 fps CFR, TV-range `yuv420p` MP4 using each frame's timestamp. |
| `assets/reel-starter/capture/sheet.mjs` | `node sheet.mjs <prefix> <png...>`: contact sheets (3 x 2) of review PNGs. |
| `assets/reel-starter/public/databro-avatar.jpg` | Avatar for the cover lockup. |
| `assets/reel-starter/public/teal-scribble.png` | Teal scribble backdrop for the reel cover (brand asset, never redrawn). |
| `assets/reel-starter/public/cta-chevrons.png` | CTA overlay: glitch chevrons. |
| `assets/reel-starter/public/cta-avatar-glow.png` | CTA overlay: avatar glow ring. |
| `assets/reel-starter/public/cta-grid.png` | CTA overlay: neon grid floor. |
| `assets/reel-starter/public/brand-kit/logos/databro-avatar.jpg` | Avatar for the base canvas lockup. |
| `assets/reel-starter/public/brand-kit/audio/sfx/callout-ding.wav` | SFX: callout chime. |
| `assets/reel-starter/public/brand-kit/audio/sfx/keyboard-typing.wav` | SFX: typing. |
| `assets/reel-starter/public/brand-kit/audio/sfx/mouse-click.wav` | SFX: click (gate opens, steps light up). |
| `assets/reel-starter/public/brand-kit/audio/sfx/pop-up.wav` | SFX: pop on reveals. |
| `assets/reel-starter/public/brand-kit/audio/sfx/progress-ticks.wav` | SFX: ticks while counters and grids fill. |
| `assets/reel-starter/public/brand-kit/audio/sfx/whoosh-transition.wav` | SFX: scene transitions. |
| `assets/reel-starter/public/sfx/riser.wav` | SFX: 1.5 s riser into the payoff word. |
| `assets/reel-starter/public/sfx/impact.wav` | SFX: impact hit on the payoff word. |
| `assets/reel-starter/public/sfx/swish.wav` | SFX: zoom moves and capture cuts. |
| `assets/databro-avatar.jpg` | Official circular warm cream illustrated avatar asset. |
| `assets/databro.brand.starter.ts` | Isolated TypeScript brand tokens, color palette, and canvas presets. |
| `assets/generate_databro_cloned_vo.starter.py` | Generating each scene voiceover and caption timings. |
| `references/model-agnostic-operating-guide.md` | Open first when running in any agent or with any model: the operating contract, read order per task, the checks to run, fallbacks for missing capabilities, tips for smaller models, the handoff prompt. |
| `references/walkthrough-capture-guide.md` | Building a reel from real screen captures: when to use, consent and signed-out vs granted sessions, setup, recording geometry, writing scenes with the Director, recording, editing segments to the spoken cues, layouts A and B, SFX map, the roadmap listicle shape, checks and pitfalls. |
| `references/reel-production-guide.md` | Building any 9:16 reel with the reel starter: stages and gates, one-time tool setup (venv, aligner, whisper, env vars), `script.json`, scene design at 9:16, visual review checklist, voiceover sync, render, verify, deliver, troubleshooting. |
| `scripts/check_text.py` | `python <skill-dir>/scripts/check_text.py <paths>`: lint for em / en dashes and lo / lu / loe / gue, plus caption chunk length; run before every delivery (exit 1 on errors). |
| `references/databro-brand-assets-checklist.md` | Actionable tracking checklist for all Databro brand kit assets. |
| `references/databro-brand-guidelines.md` | Full brand guidelines, extracted color palette, and React Icons rules. |
| `references/databro-ink-fill-style.md` | Open before designing anything visual: the Ink & Fill rule, color roles, cover options and rotation, inner-slide patterns, CTA end slide, reel covers, starter usage, gotchas, checklist. |
| `references/databro-tables-and-charts.md` | Open before putting a table or chart on a slide: placement, 6 table styles by content, 15 chart types by question, specs, color jobs and the palette check, honest numbers, checklist. |
| `references/databro-content-and-voiceover-guide.md` | Writing or reviewing any voiceover script, or syncing the creator's recorded voiceover: content archetypes, the storytelling script rules (2 to 3 second hook, story arc, spoken rhythm, AI-ish patterns), pacing, Closed Caption chunking at breath groups, and the recorded-voiceover speed (1.1x), denoise and sync workflow. |
| `references/databro-video-cover-spec.md` | Planning or rendering the cover of any Reels / TikTok / Shorts / YouTube video: Ink & Fill at 9:16, short question titles, the five 9:16 grounds, safe area, option rotation, checklist. |

---

## Databro Signature Rules

### 1. Mandatory Upfront Gate (Ask Before Design / Render)
* **Never generate still images, carousels, or video renders automatically.**
* Always present the topic, content archetype, storyboard plan, and the cover concept (headline, hook, key visual) to the user first.

### 2. Always Ask for Content Archetype and Topic First
* Confirm which **Content Archetype** to build:
  - **1. Step-by-Step Technical Tutorial** (`code-walkthrough`, `60s`)
  - **2. Data Science / AI Concept Explainer** (`concept-theory`, `45s`)
  - **3. Tool / Library Listicle** (`tool-listicle`, `45s`; as a roadmap of resources with real captures, 40 to 55 s: `references/walkthrough-capture-guide.md` section 10)
  - **4. Product / Feature Launch Reel** (`launch-showcase`, `15s`)
  - **5. Career / Opinion Editorial** (`opinion-editorial`, `30s`)
* Confirm duration, aspect ratio (`9:16`, `4:5`, `1:1`, `16:9`), and voiceover mode.

### 3. Always Build on `<DatabroBaseCanvas />`
* Never place lockups or captions inside individual transitioning scenes.
* For reels, start from `assets/reel-starter/`: its `src/Reel.tsx` already mounts the base canvas, voiceover clips, SFX and the CTA overlay, so a new reel only writes `src/data/script.json` and `src/post.tsx` (`references/reel-production-guide.md`).
* Mount [`DatabroBaseCanvas.starter.tsx`](assets/DatabroBaseCanvas.starter.tsx) at Root level:
  - **Layer 0 (Canvas)**: Solid `#121212` matte charcoal background stays static (no gradients, no glow). Visual elements on the stage follow Ink & Fill (Rule 9).
  - **Layer 1 (Content Stage)**: Hosts `<TransitionSeries>` with CapCut transitions. Left-aligned content: `#BB86FC` question headline, white subline, clean visual.
  - **Layer 2A (Top-Left Lockup)**: Anchored at `top: 108px, left: 100px` (`64x64px` avatar + `Databro / Belajar Data Science` in `#F2EFEB`). Animates once at `frame 0..12`.
  - **Layer 2B (Top-Right Handle)**: Anchored at `top: 108px, right: 100px` (`@databro.id` in `#F2EFEB`, `24px` Regular italic).
  - **Layer 3 (Fixed Captions)**: Locked at **`Y = 1480px`** (`9:16`, 2-4 word ALL-CAPS `#FFFFFF` chunks, zero vertical bounce).
  - **Layer 4 (Audio & SFX)**: Plays BGM and timed SFX cues.

### 4. Vector Icons Standard : React Icons Exclusively
* Strictly ban AI-generated images, clipart, 3D cartoon emojis, or arbitrary doodles.
* Icons come exclusively from **React Icons** (`react-icons/lu`, `react-icons/tb`, `react-icons/fi`; `fa6` filled icons in the CTA row). Illustrations are hand-coded Ink & Fill drawings from `assets/carousel-starter/` plus the user's brand assets.

### 5. Absolute Ban on Em-Dashes
* Strictly zero em-dashes (`—`) or en-dashes (`–`) anywhere in titles, slides, code comments, Closed Captions, or scripts. Use colons (`:`), arrows (`->`), or hyphens (`-`).

### 6. Tone of Voice and Pronoun Guardrails ("Kamu/Kita", Never "Lo")
* **Strictly Prohibited**: NEVER use `"Lo"`, `"Lu"`, `"Loe"`, or `"Gue"`.
* **Required Address**: Always use **`"Kamu"`** (default learner), **`"Anda"`** (enterprise), and **`"Kita"`** (collaborative).
* **The "Bro" Salutation**: Energetic brand greeting and sign-off (*"Simpelnya gini, bro!"*), paired with `"kamu"`.
* **Storytelling, never stiff**: scripts open with a hook of 9 words or fewer in the first 2 to 3 seconds and then tell a story (Setup -> Discovery -> Payoff -> Takeaway + CTA) in flowing 10 to 22 word sentences. No stacked short sentences, colon-dictated lists, or *"pertama/kedua/ketiga"* in the voiceover. Rules and examples: `references/databro-content-and-voiceover-guide.md` (Storytelling Script).

### 7. Voiceover Talent Pitch Calibration
* Master audio calibration fundamental frequency $F_0 \approx 86\text{--}90$ Hz (warm baritone).
* Edge-TTS: Voice `id-ID-ArdiNeural`, pitch `"-4Hz"`, rate `"-2%"`.
* Buffer rules: Head Delay = 10-12 frames, Tail Delay = 12-14 frames, Outro Hold = 24 frames.
* **Creator-recorded voiceover (default)**: denoise the takes (`denoise.py`), then speed the recording up **1.1x** (the creator's preference since 2026-12-01; 1.2x only when asked) with ffmpeg `atempo` so the pitch is unchanged (natural pace about 123 wpm becomes about 135 wpm), and normalize to **-14 LUFS** so the voice is loud and clear. Captions follow the spoken words and are re-timed by forced alignment. Workflow and checks: `references/databro-content-and-voiceover-guide.md`, section 10; the scripts that do it are in `assets/reel-starter/scripts/`, and the step-by-step procedure with tool setup is `references/reel-production-guide.md`.

### 8. Every Video Ships a Cover
* For every Reels, TikTok, Shorts, feed video, or YouTube deliverable, also design and render a dedicated **cover image** (`cover.png`, same size as the video). Never rely on a frame grabbed from the video: mid-animation frames and burned-in captions look unfinished in the profile grid.
* Build it with the Ink & Fill `Cover` template (`assets/carousel-starter/src/cover.tsx`, `format="reel"`): lockup + `@databro.id`, **no captions**, outlined teal tag, lavender topic + cream title, subline, and an Option A scene or Option B board on the teal scribble asset, rotated with the previous post.
* On `9:16`, stand the hero on one of the five 9:16 grounds (short desk, ground shadow, big hero, desk mat, dark desk), never the full-length table, and prefer a short question title (`references/databro-video-cover-spec.md` section 3.1).
* On `9:16`, keep the title and the hero's key part inside **Y 380 to 1500** so the 3:4 profile-grid crop and the 4:5 feed preview stay readable. Check both the full frame and the 3:4 crop before delivering.
* Render it as a still and deliver `cover.png` next to the video files with `coverType` in the content spec. Details and checklist: `references/databro-video-cover-spec.md`.

### 9. Ink & Fill for Every Visual
* Every visual (cover, inner slide, reel scene) is a **filled** shape with a thick black ink edge and a slight hand-drawn wobble: cream objects, brand-color fills, icons inside shapes, filled pills for labels. **Never outline-only shapes on the dark canvas.**
* Color roles: lime = the hero / "you" / the answer (one focus), teal = similar / good, lavender = headlines, topic term, secondary, grey = far / discarded, coral = failure only.
* **Panel rule:** covers are always the full ink scene; on inner slides a card (panel) is only for real objects (result lists, code windows, number cards, quotes, fact callouts), while diagrams, tables and charts sit directly on the dark canvas as filled shapes with cream connectors.
* **Tables and charts:** pick the table style by content (A Grid default, B Tile for a versus with a winner, C Paper as an object, D DataFrame for dataset rows, E Metric for scores, F Check matrix for features) and the chart type by the question, following `references/databro-tables-and-charts.md`. Tables are real grids with a filled header; charts use filled marks, canvas gaps, a legend for 2+ series, one lime callout, and honest, computed numbers.
* Build from `assets/carousel-starter/` (`ink.tsx`, `scene.tsx`), copy patterns from `src/example-vector-database.tsx`, and compare with `assets/brand-kit/references/ink-fill/`. Full standard and gotchas: `references/databro-ink-fill-style.md`.

### 10. Covers Rotate Between Two Options
* Carousel slide 1 and every reel / video cover share one layout: outlined teal tag, lavender topic + cream title (3 lines), subline, scene on the hand-made teal scribble asset (never redrawn in code).
* **Option A, Scene**: an everyday object showing the topic's UI. **Option B, Board**: the core idea drawn on a cream board. Use the option the last delivered post did not use (read `coverType` in the latest `content-spec.json`), record `coverType` on delivery, and ask when unsure. New options from the user join the rotation (`databro-ink-fill-style.md`, section 3).

### 11. Fixed CTA End Slide
* The last carousel slide is `CtaSlide` built from `cta-chevrons.png`, `cta-avatar-glow.png`, `cta-grid.png` (never redrawn), with the fixed engagement row. Only the headline changes: a topic question or share invitation, at most 2 lines.

### 12. Real Screen Captures Need Consent
* Walkthrough reels record a real browser. Ask before installing anything and before every recording session; record **headed** so the creator can watch.
* Default to a fresh **signed-out** browser for public pages. Record the creator's signed-in session only in a dedicated profile they signed into by hand, and only after their yes for that recording (`record.mjs --profile <dir> --confirmed`). Never type credentials or click account actions unasked; crop out any account details that show.
* Build capture scenes with `assets/reel-starter/capture/` and `src/capture/CaptureView.tsx`, and land every highlight on its spoken cue: `references/walkthrough-capture-guide.md`.

---

## Definition of Done

* Storyboard/script was presented to and approved by the user before rendering.
* Content adheres to the Full Spectrum rule and positive/neutral editorial constraints.
* Composition wraps scenes in `<DatabroBaseCanvas />` using `databroBrand` tokens (`#121212`, `#FFFFFF`, `#BB86FC`, `#03DAC6`, `#C1FF72`, `#FF5757`, `#24292E`) with zero CSS gradients and zero glows.
* Left-aligned stage layout, fixed top-left lockup, top-right handle, and fixed Closed Captions at Y=1480px.
* Vector icons from React Icons only; visuals follow Ink & Fill (filled shapes, ink edges, no outline-only shapes), built from `assets/carousel-starter/`.
* Covers use the rotated option with `coverType` recorded; carousels end with the asset-based CTA slide.
* Inner slides follow the panel rule; tables and charts follow `references/databro-tables-and-charts.md`.
* Every rendered slide or cover was opened and checked against `assets/brand-kit/references/ink-fill/` before delivery.
* Zero em-dashes across all text.
* The voiceover script reads as a story: hook within the first 2 to 3 seconds (9 words or fewer), flowing sentences, and caption chunks cut at breath groups.
* A recorded voiceover is denoised, sped up 1.1x (unless the user chose otherwise) with pitch kept, normalized to -14 LUFS, and captions are re-timed to it and checked on the final MP4.
* The delivery holds the captioned video (no-caption render only when asked); A/B variants are delivered with `--extra-video`.
* Walkthrough reels: installs and every recording session were approved by the creator; capture clips are 1200x1360 TV-range `yuv420p`; no account details are visible.
* A matching `cover.png` was rendered for the video (Ink & Fill `Cover` at the video's size, no captions, safe area checked in the 3:4 crop) and delivered next to the video.
* The project type-checks (`npx tsc --noEmit`) and still images render accurately.
* `python <skill-dir>/scripts/check_text.py` on the project `src/` and the delivery folder reports 0 errors.
* Reels: review stills (`assets/reel-starter/scripts/stills.mjs`) were checked against `references/reel-production-guide.md` section 6, `verify_sync.py` printed PASS on the final MP4, and the delivery folder was written with `write_deliverables.py`.
* The report to the user lists the checks that ran, their results, and anything not checked (for example images the agent could not view).
