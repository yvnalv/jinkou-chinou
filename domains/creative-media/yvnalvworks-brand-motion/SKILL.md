---
name: yvnalvworks-brand-motion
description: "yvnalvworks (@yvnalvworks / yvnalvworks.com) brand motion skill extending the-motion-designer. Applies the yvnalvworks look: matte charcoal grain background (never a flat fill), Poppins Bold headlines in white and Warm Ivory #F0ECE2, one Electric Lime #C1FF72 phrase, the avatar lockup, Lucide 2px monoline icons, captions at Y=1480px. Renders 4:5 carousel covers and slides matching the published covers, a 9:16 cover for every reel, and Remotion reels from the bundled starter: story reels with an animated visual per beat, and walkthrough reels from real screen captures (headed Playwright, signed out or Yovan's session only after asking; auto-zoom, lime highlights and pills on the spoken word) in version A (panel frame) or B (full flow), or both for an A/B test. Syncs Yovan's recorded takes like Databro: denoise, per-take forced alignment, 1.1x, -14 LUFS, its own SFX set, captioned-only delivery. Use for yvnalvworks carousels, covers, slides, reels or videos, or /yvnalvworks-brand-motion."
metadata:
  version: 0.12.0
---

# yvnalvworks Brand Motion: Visual Identity and Canvas Engine

Specialized brand motion and visual design skill extending **`the-motion-designer`** exclusively for **yvnalvworks (Yovan Alvianto : yvnalvworks.com / `@yvnalvworks`)**.

This skill isolates all yvnalvworks visual guidelines, typography, color tokens, the grain background, reference covers, Lucide monoline vectors, Remotion canvases, sound set, and automated 4:5 carousel slide renderers so they never mix with other brands (such as Databro or GLM). Since 0.12.0 reels follow the same production approach as Databro (walkthrough captures, the per-take voice pipeline, SFX, A/B versions) while keeping every yvnalvworks asset and visual rule.

> [!WARNING]
> **CRITICAL GATE (No Unrequested Visual Generation):**
> Do not generate slide images, videos, or Canva designs without prior confirmation from the user.
> Always review the narrative arc, slide copy, or video script with the user before executing rendering scripts.

---

## When to Use

* When designing or rendering 4:5 Instagram carousel slides and covers for `@yvnalvworks`.
* When producing 9:16 Remotion reels from a `reel.json` script, starting from `assets/reel-starter/`.
* When building a **walkthrough reel from real screen captures**: a search typed live, a repo or docs page opened, the camera zooming to the proof, highlights and pills on the spoken words. It can be version A (panel frame), version B (full flow), or both for an A/B test (`references/walkthrough-capture-guide.md`).
* When Yovan has recorded the voiceover and the reel needs syncing (`references/voiceover-sync.md`).
* When formatting Lucide 2px monoline SVG vectors and high-contrast technical diagrams.
* When exporting videos or slide decks to `C:\Users\yvnal\OneDrive\04. yvnalvworks\Contents\`.
* Invoke via slash command: `/yvnalvworks-brand-motion`.

## When NOT to Use

* Do not use for Databro Studio content (use `/databro-brand-motion` instead).
* Do not use for GLM Systems enterprise marketing (use `/glm-brand-motion` instead).
* Do not use for early topic ideation or research before copy is drafted (use `/yvnalvworks-content-ideas` first).

---

## Bundled Resources

| Path | Purpose & When to Load |
|---|---|
| `references/cover-slide-spec.md` | Open for every carousel cover: measured layout, lockup, headline type scale, highlight rule, and review checklist. |
| `references/yvnalvworks-brand-guidelines.md` | Core color tokens, background rule, Poppins typography, and prohibited visuals. |
| `references/yvnalvworks-brand-assets-checklist.md` | Verification checklist for background, avatars, logos, tokens, reference covers, and storage locations. |
| `references/lucide-icon-spec.md` | Technical SVG rules and concept-to-icon mapping for Lucide vectors. |
| `references/reels-motion-system.md` | Open for every reel: centered layout, timing from the voice, story beat to visual patterns (including walkthrough and roadmap beats), motion and sound rules, color meaning, icons, captions, deliverables and QA. |
| `references/walkthrough-capture-guide.md` | Open before any screen-capture reel: consent and session rules, setup, recording geometry, writing scenes with the Director, recording, editing to the voice (segments, marks, `markWindow`), versions A and B, sound, the Roadmap Listicle shape, checks. |
| `references/voiceover-sync.md` | Open when Yovan has recorded the voiceover: tools on this machine, the eight-step pipeline (prepare, denoise, transcribe, score wordings, sync at 1.1x and -14 LUFS, timeline, render, verify), wording checks, deliver, gotchas. |
| `scripts/render_carousel.py` | Playwright renderer on the grain background: 4:5 slides (2160x2700 PNG) or, with `"format": "reel"` (or `--format reel`), the 9:16 reel/video cover (2160x3840 PNG): `python <skill-dir>/scripts/render_carousel.py <spec.json> --out <dir> [--scale 2] [--format feed\|reel]`. A slide's optional `file` sets the output name. `cover` slides take a `headline` (`\n` breaks, `[[...]]` lime) and, for a series, an optional one-line `subtitle` (`Part N of M · Subject`, Warm Ivory); `html` slides take a fragment (wrapped in the brand shell) or a full document with `{{BG}}`, `{{AVATAR}}`, `{{FONTS}}` tokens. Prints JSON; exits 1 if Poppins failed to load or a hand-broken cover line overflowed the 860px measure and wrapped (or a subtitle ran wider than 860px). |
| `assets/brand-kit/backgrounds/yvnalvworks-grain-bg.png` | The background of every slide and video frame (matte charcoal grain). Never substitute a flat fill. |
| `assets/reference-covers/cover-ref-listicle-ai-updates.jpg` | Published listicle cover. Compare renders against it. |
| `assets/reference-covers/cover-ref-should-know-maf.jpg` | Published "What X Should Know About Y" cover. Compare renders against it. |
| `assets/brand-kit/guidelines/yvnalvworks.tokens.json` | Machine-readable design tokens: colors, background, typography, cover layout, safe zones. |
| `assets/brand-kit/logos/yovan-avatar-color.png` | Color avatar used in the cover lockup (66px circle). |
| `assets/brand-kit/logos/yovan-avatar.png` | Grayscale 1080px headshot for large placements. |
| `assets/brand-kit/logos/yvnalvworks-logo-transparent.png` | Official transparent wordmark logo. |
| `assets/reel-starter/README.md` | How to copy the starter to `C:\yvnalv\yvnalvworks\remotion-demos\<reel-name>\`, add brand assets and `reel.json`, write `src/post.tsx`, sync the voice, render, review, and deliver. |
| `assets/reel-starter/package.json` | Pinned Remotion 4.0.542 (cli, bundler, renderer, google-fonts), lucide-react 0.460.0, React 18; `timeline`, `timeline:voice`, `typecheck`, `review`, `render`, `render:b`, `render:clean`, `render:lowmem`, `render:b:lowmem` scripts. |
| `assets/reel-starter/tsconfig.json` | TypeScript config (JSON imports enabled). |
| `assets/reel-starter/remotion.config.ts` | JPEG frames at quality 95, overwrite output. |
| `assets/reel-starter/src/index.ts` | Registers the root. |
| `assets/reel-starter/src/Root.tsx` | `YvnalvworksReel` (version A, captions), `YvnalvworksReelB` (version B, captions), `YvnalvworksReelClean` (no captions, only when asked). |
| `assets/reel-starter/src/Reel.tsx` | Generic shell: grain background, the post's scenes, end card, lockup, voice, SFX, captions, variant context. Not edited per post. |
| `assets/reel-starter/src/post.tsx` | The reel being built: `SCENES` and `sfx(variant)`; re-exports the story example until replaced. |
| `assets/reel-starter/src/example-story.tsx` | Example story reel (98% model on a factory camera): Panels, AppTiles, LineChart, Meter, the lime Wipe, payoff SFX. |
| `assets/reel-starter/src/example-walkthrough.tsx` | Example Roadmap Listicle with real captures from one config, rendering as version A or B: `PathList` hook (payoff in frame 0), capture steps, illustrated steps, recap, SFX derived from the capture event log. Tested 2026-12-01. |
| `assets/reel-starter/src/theme.ts` | Poppins and JetBrains Mono loading, color tokens, centered layout constants (center x 540, content x 120 to 960, captions y 1480). |
| `assets/reel-starter/src/timing.ts` | `at(id)`, `until(id)` from captions; `sceneStart(n)`, `sceneEnd(n)`, `voiceStart(n)`, `wordAt(n, word)` from scenes; `pop`, `ease`, `span`, `mix`, `rand`. |
| `assets/reel-starter/src/variant.tsx` | `VariantContext`, `useVariant()`, `SceneFrame` (A Panel slide, B zoom-through) and `ZoomScene`. |
| `assets/reel-starter/src/sfx.tsx` | The yvnalvworks SFX set with default volumes, `SfxTrack`, `payoffHit(frame)` (riser ending on the word plus impact). |
| `assets/reel-starter/src/voiceover.ts` | `VOICEOVER_FILE`, written by `build_timeline.py` (null while the timing is an estimate). |
| `assets/reel-starter/src/components/Base.tsx` | Background, TopLockup, Captions, Wipe, AppTile, Tag. |
| `assets/reel-starter/src/components/Patterns.tsx` | Panel, StepHeading, PhoneFrame, LineChart, Meter, StepRail, EndCard, morph. |
| `assets/reel-starter/src/capture/CaptureView.tsx` | Real-capture player: `seg(f0, f1, t0, t1)` segments, auto-zoom from the event log, lime click rings, `MarkBox`, `frameAtClipTime()`, `findEvent()`. |
| `assets/reel-starter/src/capture/Walkthrough.tsx` | Frames and overlays around a capture: `BrowserPanel` (A), `FlowWindow` (B), monoline browser bar, `HStepRail`, `StepProgress`, `StepTitle`, `ProofPill`, `PillRow`, `CamPill`, `fit()`, `markFrame()`, `markWindow()`, layout constants. |
| `assets/reel-starter/src/data/reel.json` | Example script (the content-ideas story starter); replace with the reel's `reel.json`. |
| `assets/reel-starter/src/data/captions.json` | Caption cues in seconds, written by `build_timeline.py` (estimate for the example). |
| `assets/reel-starter/src/data/scenes.json` | Scene and word times in seconds, written by `build_timeline.py`. |
| `assets/reel-starter/src/data/capture/cap-readme.json` | Example capture event log (signed-out GitHub README: stars, lesson heading), used by `example-walkthrough.tsx`. |
| `assets/reel-starter/src/data/capture/cap-l01.json` | Example capture event log (lesson 01 page, tokenizer example). |
| `assets/reel-starter/public/sfx/typing.wav` | SFX: muted keyboard for typed spans. |
| `assets/reel-starter/public/sfx/click.wav` | SFX: trackpad click. |
| `assets/reel-starter/public/sfx/pop.wav` | SFX: rounded pop for pills and tiles. |
| `assets/reel-starter/public/sfx/ding.wav` | SFX: glassy chime when a highlight lands. |
| `assets/reel-starter/public/sfx/whoosh.wav` | SFX: scene change. |
| `assets/reel-starter/public/sfx/swish.wav` | SFX: zoom moves and capture cuts. |
| `assets/reel-starter/public/sfx/riser.wav` | SFX: riser into the payoff word. |
| `assets/reel-starter/public/sfx/impact.wav` | SFX: impact on the payoff word. |
| `assets/reel-starter/capture/package.json` | The capture kit's own npm project (Playwright 1.65.1 pinned); `npm install` here only. |
| `assets/reel-starter/capture/record.mjs` | `node record.mjs <scene ids>`: headed recording per scene (frames, `events.json`, MP4); `--headless` dry runs; `--login --profile <dir>` lets Yovan sign in by hand; `--profile <dir> --confirmed` records the granted session. |
| `assets/reel-starter/capture/director.mjs` | Cursor, typing, clicks, eased scrolls, text selection, marks and the event log; injects the yvnalvworks cursor (Warm Ivory arrow) and lime click ripple. |
| `assets/reel-starter/capture/scenes.mjs` | Tested example scenes (`cap-readme`, `cap-l01`) and helpers (`searchFor`, `openLesson`, `scrollMark`) to copy per reel. |
| `assets/reel-starter/capture/assemble.mjs` | `node assemble.mjs <ids>`: frames to a 30 fps CFR, TV-range `yuv420p` MP4 using each frame's timestamp (finds Remotion's ffmpeg on any platform). |
| `assets/reel-starter/capture/sheet.mjs` | `node sheet.mjs <prefix> <png...>`: contact sheets (3 x 2) of review PNGs. |
| `assets/reel-starter/scripts/media.py` | Shared helpers: find Remotion's ffmpeg, run it without stdin, read WAV peak and length. |
| `assets/reel-starter/scripts/prepare_takes.py` | `python scripts/prepare_takes.py "<voiceover folder>" [--order ...]`: one take per scene to `vo/raw/s<N>.wav` (16 kHz) and `s<N>-48k.wav`, ordered by the number in the file name, near-silent takes skipped, stale takes cleared; exits 2 when the count differs from the scenes. |
| `assets/reel-starter/scripts/denoise.py` | Removes fan and AC noise (numpy spectral gating, high-pass); keeps the originals as `.orig.wav`. |
| `assets/reel-starter/scripts/transcribe.py` | whisper.cpp transcript per take (`--lang en`): what was actually said, never timing. |
| `assets/reel-starter/scripts/score_variants.py` | Picks the wording that was actually said by MMS alignment score per variant (`vo/variants.json`). |
| `assets/reel-starter/scripts/check_takes.py` | Optional pre-check: cut-off endings, skipped words and MMS's own reading per take. |
| `assets/reel-starter/scripts/en_text.py` | Written English to spoken words for the aligner: numbers, years, percents, acronyms letter by letter, `SAY` readings, syllables. |
| `assets/reel-starter/scripts/sync_voiceover.py` | Per take: forced alignment, silence and pause trim, `--speed 1.1`, two-pass loudnorm to `--lufs -14`, word and cue times -> `public/vo/s<N>.wav`, `src/data/alignment.json`. |
| `assets/reel-starter/scripts/build_timeline.py` | Scenes end to end -> `src/data/captions.json`, `src/data/scenes.json`; with `--alignment` also `public/voiceover.wav` and `VOICEOVER_FILE`. Standard library only. |
| `assets/reel-starter/scripts/verify_sync.py` | Caption sync on the rendered MP4: PASS when the mean offset is under 0.1 s and the max under 0.25 s. |
| `assets/reel-starter/scripts/review.mjs` | `node scripts/review.mjs A B [--frames ...]`: review stills (two per scene, or chosen frames), bundling once. |
| `assets/reel-starter/scripts/write_deliverables.py` | Copies the captioned MP4s (plus `--extra-video` variants), aligned captions and the final voice to the OneDrive folder and updates `reel.json`; fails on em or en dashes. |
| `assets/reel-starter/scripts/make_sfx.py` | Regenerates the yvnalvworks SFX set (numpy, fixed seed). |

---

## Visual Design Standard

1. **Background**: the grain image `assets/brand-kit/backgrounds/yvnalvworks-grain-bg.png` scaled with `cover` on every slide and frame. `#121212` is only the fallback behind it, never the visible background.
2. **Typography**:
   - `Poppins` for headlines, lockup, and body. Headlines 700 Bold, tracking `-0.04em`, line height `1.02`; subheadings 600; body 400.
   - `JetBrains Mono` or `Geist Mono` (500) for slide counters (`01 / 05`), code blocks, URLs, and metrics.
3. **Color**: headlines `#FFFFFF`, handle and body `#F0ECE2` Warm Ivory, secondary `#8E8E93`, muted `#71717A`.
4. **Accent Highlight**: `Electric Lime` (`#C1FF72`) on exactly one punchline phrase per slide, and as solid backgrounds for framework cards, highlight boxes and the active step.
5. **Cover (slide 1, and every reel or video)**: color avatar + `yvnalvworks` / `@yvnalvworks` lockup above a 96px Poppins Bold headline of 2 to 4 hand-broken lines, left-aligned text in an optically centered block, nothing else on the slide. Reels and videos always get the same cover at 9:16 (`reel-cover.png`). A multi-part series shares one cover and adds a single Warm Ivory subtitle line (`Part 3 of 7 · Teach It PPE`) under the headline. Full spec: `references/cover-slide-spec.md`.
6. **Copy on slides**: Render copy as the flowing sentences delivered by `/yvnalvworks-content-ideas`. Never chop body copy into fragment bullets or ALL CAPS labels; give sentences room to breathe (body 28 to 32px, line height 1.45).
7. **Lucide Monoline Icons**: strict 2px stroke width, rounded caps, rounded joins, zero fills, 24x24 viewBox.
8. **Reels Safe Zones (9:16)**:
   - Header safe area: 0 - 150px
   - Bottom interaction safe area: 1640 - 1920px
   - Right action strip: 960 - 1080px
   - Closed Captions locked at: Center Y = 1480px
   - Caption style: sentence case breath groups (3 to 9 words, max 48 characters, up to two lines) from the script, Poppins 600, white, no ALL CAPS
   - Hook: the hook visual is on screen from frame 0 (no fade-in or logo intro). In a story reel one hero object travels through the story; in a Roadmap Listicle frame 0 shows the whole path (`references/reels-motion-system.md`, section 1b)
9. **Walkthrough captures**: signed-out dark-mode pages at 600 x 680 (2x), the Warm Ivory cursor with a lime ripple, lime `MarkBox` highlights with a charcoal edge, Lucide pills; capture frames stay inside x 120 to 960. No third-party logos are drawn by us (a page may show its own).
10. **Sound**: only the yvnalvworks SFX set in `public/sfx/`, under the -14 LUFS voice, no background music.

---

## Workflow

1. **Confirm copy.** Get the approved slide copy or `reel.json` (usually from `/yvnalvworks-content-ideas`). For the cover, confirm the headline line breaks and the single lime phrase. For a walkthrough reel, confirm the version (`video.variant`: A for lists and roadmaps, B for live demos and flows, or both for an A/B test; ask when the content type doesn't decide it).
2. **Build the spec.** Slide 1 is a `cover` slide. Body slides are `html` fragments that use Poppins, Lucide icons, and the lime accent; the renderer puts them on the grain background.
3. **Render** with `scripts/render_carousel.py` to the agreed folder under `C:\Users\yvnal\OneDrive\04. yvnalvworks\Contents\Instagram\[MM. Month YYYY]\` (for example `12. December 2026\Reels\[261203] Title\`, or a series part's `Render\` folder). If the JSON reports a Poppins warning, fix connectivity and re-render; do not ship fallback fonts. If it reports a cover overflow warning, re-break the headline and re-render.
4. **Compare.** View the rendered cover next to a file in `assets/reference-covers/` and walk the checklist in `references/cover-slide-spec.md`. Fix any drift in scale, position, background, or highlight before handing over.
5. **Reels.** Open `references/reels-motion-system.md`. Copy `assets/reel-starter/` to `C:\yvnalv\yvnalvworks\remotion-demos\<reel-name>\` (see its README), put the reel's `reel.json` in `src/data/`, run `npm run timeline`, and write `src/post.tsx` from `example-story.tsx` or `example-walkthrough.tsx`: one visual per story beat keyed to its cue, scene or spoken word. Keep content centered on x 540, typecheck, render the captioned reel (and `render:b` when B is wanted), render the 9:16 cover from `cover-spec.json`, and open review stills (`node scripts/review.mjs A B`) for centering, safe zones and overlaps.
6. **Walkthrough captures.** Follow `references/walkthrough-capture-guide.md`. Ask before installing Playwright or Chromium and before every recording session (sites, actions, signed out or granted). Probe headless, then record headed so Yovan can watch. Check marks on extracted frames, copy clips and event logs into the project, and land every highlight and pill on its spoken word.
7. **Voiceover.** When the recording arrives, follow `references/voiceover-sync.md`: prepare the takes (one per scene), denoise, transcribe, score any unsure wording and fix `reel.json` to what was said, sync at 1.1x and -14 LUFS, `npm run timeline:voice`, re-render, run `verify_sync.py` (PASS), check every beat still finishes in time, and deliver with `write_deliverables.py` (captioned renders only unless asked).

---

## Rules

1. **Ask before installs and recordings.** Show what will be installed and wait for a yes. Ask before every capture session. Record Yovan's signed-in session only with his yes for that recording (`--confirmed`); never type or read credentials, never click account actions he didn't ask for, and crop or cover any account detail that shows.
2. **Headed recordings.** Yovan watches captures live; headless only for probes and dry runs.
3. **Captioned delivery.** Deliver the captioned renders (A, and B when made); the clean render only when asked.
4. **Captions are what was said.** After syncing, captions match the spoken words; differences are settled with `score_variants.py`, never guessed.

---

## Definition of Done

A task run of `yvnalvworks-brand-motion` is complete when:
1. Concept and copy were confirmed with the user prior to visual rendering.
2. Every slide or frame sits on the grain background image, not a flat fill.
3. Design complies with yvnalvworks tokens (Poppins type, white and Warm Ivory text, one #C1FF72 phrase).
4. The cover matches the reference covers in layout, lockup, and type scale.
5. All icons follow authentic Lucide 2px monoline SVG specifications.
6. Reels: every story beat has an animated visual or a capture keyed to its cue or spoken word, content is centered on x 540, charts carry an `illustrative` tag, no third-party logos are drawn, review stills were opened, and the captioned MP4 (plus version B when asked) and `reel-cover.png` are in the reel folder.
7. Walkthrough reels: installs and every recording were approved, captures are signed out or explicitly granted, highlights sit on their targets in the review stills, and nothing private is visible.
8. Voiced reels: takes were denoised and synced at 1.1x and -14 LUFS, captions match what was said, `verify_sync.py` passed on each delivered render (report the mean and max offset), and the final audio plus aligned captions are in the reel folder.
9. Rendered slides or videos were output to the designated directory and visually inspected.
