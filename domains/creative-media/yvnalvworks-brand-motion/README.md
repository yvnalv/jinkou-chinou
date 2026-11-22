# yvnalvworks-brand-motion

yvnalvworks (`@yvnalvworks` / `yvnalvworks.com`) specialized brand motion and visual design skill extending `the-motion-designer`.

## When to use

* Use when rendering 4:5 Instagram carousel covers and slides for yvnalvworks that match the published reference covers.
* Use when producing 9:16 Remotion reels with animated, caption-timed storytelling visuals from `assets/reel-starter/`.
* Use when creating Lucide-based technical architecture diagrams and poster typography slides.
* Use when preparing social-media safe vertical motion graphics.
* Invoke via slash command: `/yvnalvworks-brand-motion`.

## Structure

```
yvnalvworks-brand-motion/
├── SKILL.md                                 # Core agent instructions and gates
├── README.md                                # Human documentation and changelog
├── config/
│   └── skill.yaml                           # Machine-readable manifest and policies
├── evals/
│   └── evals.json                           # Trigger and behavior eval test cases
├── references/
│   ├── cover-slide-spec.md                  # Measured cover layout, lockup, headline scale, checklist
│   ├── reels-motion-system.md               # Reel layout, timing, beat-to-visual patterns, motion, QA
│   ├── voiceover-sync.md                    # Recorded takes -> sped-up voice + aligned captions
│   ├── lucide-icon-spec.md                  # Lucide SVG standards and concept mappings
│   ├── yvnalvworks-brand-assets-checklist.md# Brand kit asset checklist
│   └── yvnalvworks-brand-guidelines.md      # Background, color tokens, typography, and rules
├── scripts/
│   └── render_carousel.py                   # Playwright 4:5 renderer (cover + html slides, grain bg)
└── assets/
    ├── reel-starter/                        # Ready-to-run Remotion reel project
    │   ├── README.md                        # Setup, files, render steps
    │   ├── package.json                     # Pinned Remotion + lucide-react
    │   ├── tsconfig.json
    │   ├── remotion.config.ts
    │   ├── scripts/                         # transcribe.mjs, check_takes.py, align_voiceover.py, align_mms.py, refine_captions.py, verify_captions.mjs
    │   └── src/
    │       ├── index.ts, Root.tsx, Reel.tsx # Entry, two compositions, example reel
    │       ├── theme.ts, timing.ts          # Tokens + centered layout, caption-keyed timing
    │       ├── voiceover.ts                 # VOICEOVER_FILE switch
    │       ├── components/Base.tsx          # Background, lockup, captions, wipe, app tile, tag
    │       ├── components/Patterns.tsx      # Panel, heading, phone, chart, meter, rail, end card
    │       └── data/captions.json           # Example captions
    ├── reference-covers/
    │   ├── cover-ref-listicle-ai-updates.jpg# Published listicle cover
    │   └── cover-ref-should-know-maf.jpg    # Published "Should Know About" cover
    └── brand-kit/
        ├── backgrounds/
        │   └── yvnalvworks-grain-bg.png     # Matte charcoal grain background (every slide)
        ├── guidelines/
        │   └── yvnalvworks.tokens.json      # Machine-readable design tokens
        └── logos/
            ├── yovan-avatar-color.png       # Color avatar for the cover lockup
            ├── yovan-avatar.png             # Grayscale 1080px headshot
            └── yvnalvworks-logo-transparent.png # Transparent wordmark logo
```

## Changelog

### 0.11.0 — 2026-11-19
* Covers may be 2 to 4 hand-broken lines, so a short topic title such as `[[RAG Workflow]] / End to End` renders as designed (`cover-slide-spec.md`, brand tokens).
* Output root is `C:\Users\yvnal\OneDrive\04. yvnalvworks\Contents\` (was `D:\yvnalv\Onedrive\04. yvnalvworks\...`).

### 0.10.0 — 2026-11-17
* New `check_takes.py`: forced-aligns each recorded take to its scene line before joining and reports skipped words, cut-off endings, and what MMS heard. Whisper had invented a repeated phrase at the end of one take and garbled spoken numbers; this check caught every real difference on PPE Safety Tracker Parts 5 to 7 (a skipped "on", "a" said for "the", "141" said as "one forty one") and flags a take cut mid-sentence.
* New `verify_captions.mjs` (`npm run verify`): runs its own pause detection on the final voiceover and fails when a cue is out of order or starts inside a pause.
* `align_voiceover.py --gain`: raises the volume after loudness normalization, lowered automatically so the peak stays at or under 0.98 (the bundled ffmpeg has no limiter).
* `align_mms.py` spells written numbers out the way they are read (`66` to "sixty six", `0.25` to "zero point two five", `.5` to "point five", `2026` to "twenty twenty six") before forced alignment. Before, a digit became an empty word and the alignment crashed on any script with a number in it. `SPOKEN` entries still win over the automatic form.
* `references/voiceover-sync.md`: the take check, volume, verification, speed range 1.1x to 1.2x, machine-neutral paths, and more missing ffmpeg features.

### 0.9.0 — 2026-11-15
* Series covers: `render_carousel.py` cover slides take an optional one-line `subtitle` (`Part N of M · Subject`, Poppins 500 36px, Warm Ivory, 40px under the headline). It rejects line breaks, highlights, dashes, and more than 44 characters, and warns when the subtitle renders wider than 860px.
* `references/cover-slide-spec.md` section 7 and the design tokens document the series subtitle; the checklist covers it.
* Renders go to the month folders `Contents\Instagram\[MM. Month YYYY]\...`.

### 0.8.0 — 2026-11-13
* Captions are timed to the recorded voice with MMS forced alignment (`assets/reel-starter/scripts/align_mms.py`, model in `remotion-demos/models/mms-fa`): every matched caption landed within 0.05 s on "How LLM Tokens Are Counted", where pause-based timing was up to 2.4 s off inside one-breath phrases and Whisper was 2 s off at a take boundary.
* `refine_captions.py` (now the fallback) matches the first two words, keeps cues ordered, allows a unique match up to 3 s away, and ends cues at Whisper's last word.
* `references/voiceover-sync.md` documents the MMS step and the silence check before rendering.

### 0.7.1 — 2026-11-13
* Reel length: as long as the story needs, under 3 minutes (was 40 to 60 seconds).
* Starter captions use the full 840px content width before wrapping.

### 0.7.0 — 2026-11-13
* Reels motion system section 1b: hook visible from frame 0, one hero object travels through the story, few headings, motion follows speech.
* Captions become breath groups (3 to 9 words, 48 characters, up to two lines); the starter `Captions` component wraps to two lines.

### 0.6.0 — 2026-11-13
* Voiceover sync is now standard: `references/voiceover-sync.md` plus `transcribe.mjs`, `align_voiceover.py`, `refine_captions.py`, and a `VOICEOVER_FILE` switch in the reel starter. Takes are matched to scenes, joined, loudness-normalized, sped up (default 1.2x), and every caption (and so every animation beat) is re-timed to the real voice. Tested on the AI Engineering Workflow reel.

### 0.5.0 — 2026-11-12
* Every reel or video now ships with a cover: `render_carousel.py` gains `"format": "reel"` / `--format reel` (1080x1920, block centered for the profile-grid crops) and a per-slide `file` name.
* Cover spec section 6 documents the reel cover; the reels motion system adds the cover to deliverables and QA.

### 0.4.0 — 2026-11-12
* Reels system from the approved "The AI Engineering Workflow" reel: `references/reels-motion-system.md` (centered layout on x 540, caption-keyed timing, one animated visual per story beat, motion rules, color meaning, captions, QA).
* New `assets/reel-starter/`: a typechecked, render-tested Remotion project with Base and Patterns components (PhoneFrame, LineChart, Meter, StepRail, AppTile, Wipe, EndCard, morph) and two compositions (captions and clean).
* Removed `assets/YvnalvworksBaseCanvas.starter.tsx`; it conflicted with the reel system (off-center margins, ALL CAPS footer).
* Tokens gain reels layout, caption style, and motion colors.

### 0.3.0 — 2026-11-12
* Storytelling copy: slides render the flowing sentences from `/yvnalvworks-content-ideas`; no fragment bullets or ALL CAPS labels.
* Reels captions are sentence-case natural phrases (3 to 6 words, max 32 characters), Poppins 600, white, one line, at Y=1480px.

### 0.2.1 — 2026-11-12
* `render_carousel.py` warns (exit 1) when a hand-broken cover line is too wide and wraps; found on the first real carousel, where "Should Know About" overflowed.
* Cover spec documents the line-width limit and the "Should Know / About [[Subject]]" break.

### 0.2.0 — 2026-11-12
* Added the published reference covers, the measured `references/cover-slide-spec.md`, and the color avatar for the cover lockup.
* Background is now the grain image `yvnalvworks-grain-bg.png` on every slide and frame; flat `#121212` fills are no longer allowed.
* Typography changed from Inter to Poppins (headlines 700, -0.04em, line height 1.02), matching the published covers. This changes rendered output.
* `render_carousel.py`: new `cover` slide type, fragment slides wrapped in the brand shell, `{{BG}}`/`{{AVATAR}}`/`{{FONTS}}` tokens, `--scale`, JSON output, font-load check; fixed `device_scale_factor` being passed inside the viewport.
* Tokens, Remotion starter, guidelines, and assets checklist updated to match.

### 0.1.0 — 2026-11-12
* Initial specialized release for yvnalvworks brand motion and slide rendering.
* Integrated Inter typography, Matte Charcoal #121212 canvas, Electric Lime #C1FF72 accents, and Lucide SVG specifications.
* Added automated Playwright 4:5 carousel renderer and Remotion base canvas starter.
