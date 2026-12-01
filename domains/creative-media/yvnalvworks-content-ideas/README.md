# yvnalvworks-content-ideas

Researches, validates, and structures evidence-backed technical content ideas for **yvnalvworks** across AI Engineering, Computer Vision, Edge Systems, and High-Performance Software Engineering, told as friendly, easy-to-follow stories that stay technically accurate.

## When to use

* Use when drafting technical carousel or reels content ideas for `@yvnalvworks` or `yvnalvworks.com`.
* Use when planning engineering breakdowns, evals architectures, edge AI pipelines, or MLOps systems.
* Use when preparing conversational reel scripts, teleprompter voiceover guides, sentence-case closed captions, and post captions for Yovan's manual voice recording.
* Use when synchronizing approved ideas to the `📆 yvnalvworks Content Planner` database in Notion.
* Invoke via slash command: `/yvnalvworks-content-ideas`.

## Structure

```
yvnalvworks-content-ideas/
├── SKILL.md                                 # Core agent instructions and gates
├── README.md                                # Human documentation and changelog
├── config/
│   └── skill.yaml                           # Machine-readable manifest and policies
├── evals/
│   └── evals.json                           # Trigger and behavior eval test cases
├── references/
│   ├── CONTENT_IDEA.template.md             # Markdown outline template
│   ├── content-formulas.md                  # Proven formulas (Roadmap Listicle) and their checks
│   ├── cover-headline-patterns.md           # Cover headline formulas from published covers
│   ├── platform-format-specs.md             # Resolution and safe zone specifications
│   ├── yvnalvworks-content-pillars.md       # Scope of 4 core engineering pillars
│   └── yvnalvworks-voice-and-tone-guide.md  # Storytelling voice, story beats, caption rules
├── scripts/
│   ├── build_reel_package.py                # reel.json -> script, teleprompter, captions, spec
│   ├── format_content_idea.py               # Markdown validator and formatter
│   └── sync_notion_planner.py               # Notion properties + Markdown handoff file
└── assets/
    ├── content-idea.starter.json            # Reference starter JSON payload
    ├── reel.starter.json                    # Reference story reel.json for build_reel_package.py
    └── reel.roadmap.starter.json            # Reference Roadmap Listicle reel.json (walkthrough, version A)
```

## Changelog

### 0.11.0 — 2026-12-01
* Voice is now "a smart friend explaining over coffee": casual, easy English with plain words, contractions, jargon explained in under 10 words, and one or two bits of light native slang per reel (never text-speak, never Indonesian). The voice guide gains the coffee and newcomer tests, a plain-word swap table, and slang rules. `build_reel_package.py` warns on stiff words (utilize, leverage, furthermore, ...) and on scripts with no contractions.
* New `references/content-formulas.md` with the **Roadmap Listicle** (`roadmap-listicle`): an ordered path of free resources, 40 to 55 s, payoff in frame 1, setup of 4.5 s or less, comment question by item 2, best item last. The evidence comes from the Databro reel of 2026-11-30 and is marked as a hypothesis for yvnalvworks. `build_reel_package.py` reports `formulaWarnings` and new `reel.json` fields: `formula`, `commentPrompt`, `scene.beat`, `scene.capture`, `video.variant` (`A` panel frame, `B` full flow, `both`).
* New `assets/reel.roadmap.starter.json` (a free course ordered into five steps), passing with zero warnings.
* The voice is sped up 1.1x in the reel (was 1.0 to 1.2): durations are now the final reel (`durationSeconds`) plus `recordingSeconds`; the teleprompter guide explains the one-take-per-scene, denoise and -14 LUFS sync done by `/yvnalvworks-brand-motion`.
* Workflow: an angles gate after research, real pages opened for walkthrough proofs, and Notion through the connected Notion MCP first (Markdown handoff as the fallback).

### 0.10.0 — 2026-11-19
* Short topic title cover (for example `[[RAG Workflow]] / End to End`) is the preferred cover for explainers, flows, and how-it-works posts. Covers may now be 2 to 4 lines and 2 to 10 words; `format_content_idea.py` accepts 2-line headlines.
* Output root is `C:\Users\yvnal\OneDrive\04. yvnalvworks\Contents\Instagram\` (was `D:\yvnalv\Onedrive\04. yvnalvworks\...`).

### 0.9.0 — 2026-11-19
* Cover headlines are professional yet casual: `references/cover-headline-patterns.md` now opens with the voice, an out-loud test, a stiff-vs-natural table, and stiff and natural signs. New formulas for flows, hidden mechanisms, and concepts shown through examples; the "Should Know" frame is kept only for named releases and dated roundups.
* `format_content_idea.py` and `build_reel_package.py` warn on stiff covers ("Should Know About" frames, textbook words such as Overview or Explained).
* Carousel and reel cover options now come from 2 to 3 different formulas with one recommended. Template example and evals updated.

### 0.8.0 — 2026-11-15
* Series covers: optional `coverSubtitle` (`Part N of M · Subject`, one line, max 44 characters, middle dot, no highlight) under one shared series headline. `format_content_idea.py` and `build_reel_package.py` validate it, and `cover-spec.json` carries it as the cover `subtitle` for `/yvnalvworks-brand-motion`. Documented in `references/cover-headline-patterns.md` section 6.
* Output folders are grouped by month: `Contents\Instagram\[MM. Month YYYY]\{Feed|Reels|Series}\[YYMMDD] Title\`, with a documented series layout (`_Plan`, `_Assets`, `_Code`, `_Cover`, `Part N - Subject`).
* `sync_notion_planner.py --markdown <file> [--body <md>]` writes a Notion handoff file for sessions without a Notion tool.

### 0.7.1 — 2026-11-13
* Reels may run as long as the story needs, under 3 minutes (was 40 to 60 seconds); `inTarget` checks 30 s to under 180 s.

### 0.7.0 — 2026-11-13
* Hook first: the first sentence is 8 words or fewer (2 to 3 seconds) and the payoff must answer it; reels follow Hook → Setup → Discovery → Payoff → Takeaway with timings.
* Voice guide rewritten against AI-ish writing: sentence rhythm rules (12 to 22 words, one short punch per part), a list of generated-sounding patterns to avoid, an honesty rule for anecdotes, and a stiff-vs-story worked example.
* `build_reel_package.py` enforces the hook, allows breath-group captions (3 to 9 words, 48 characters, two lines), and reports `styleWarnings` (stacked short sentences, choppy average, stock phrases).

### 0.6.0 — 2026-11-13
* Teleprompter guide asks for one take per scene with natural pauses, matching the brand-motion voiceover sync.
* `build_reel_package.py` keeps captions already aligned to a recorded voiceover (`--force-captions` to overwrite).

### 0.5.0 — 2026-11-12
* Every reel or video gets a cover: `reel.json` requires a `coverHeadline` (same formulas and rules as carousel covers), and `build_reel_package.py` validates it and writes `cover-spec.json` for the 9:16 cover render in `/yvnalvworks-brand-motion`.

### 0.4.0 — 2026-11-12
* New `scripts/build_reel_package.py` and `assets/reel.starter.json`: one `reel.json` generates the reel script, teleprompter guide, `captions.srt`, `captions.json`, and `content-spec.json`, and enforces the caption rules (matches spoken words, sentence case, 3 to 6 words, 32 characters, no dashes). Tested on the published AI Engineering Workflow reel (byte-identical captions and guide) and on broken inputs.
* Reels now carry a visual plan per scene: one concrete animated metaphor per story beat, matching the brand-motion reels motion system.

### 0.3.0 — 2026-11-12
* New voice: friendly, flowing storytelling instead of terse "technical English". Rewrote `references/yvnalvworks-voice-and-tone-guide.md` with the five story beats (moment, problem, turn, lesson, next step), sentence rules, and before/after examples.
* The 5-part arc (hook, anti-pattern, framework, golden rule, CTA) is now the five story beats; JSON keys are unchanged, so existing ideas still validate.
* Closed captions change from 2-4 word ALL CAPS chunks to sentence-case natural phrases (3 to 6 words, max 32 characters).
* Reels target 40 to 60 seconds at about 140 WPM; carousels run 5 to 10 slides.
* Template, platform specs, cover headline notes, formatter headings, manifest, and evals updated to match.

### 0.2.1 — 2026-11-12
* Cover headline rules: the 18-character limit is a ceiling; "Should Know About" never fits on one line, so break it as "Should Know / About [[Subject]]".

### 0.2.0 — 2026-11-12
* Added `references/cover-headline-patterns.md` from the published covers: "What X Should Know About Y", numbered "Should Know" listicles, "Should Read" roundups, and one `[[lime]]` highlight phrase.
* Slide 1 is now the cover headline; the bold-statement hook moves to the caption and reel opener.
* `format_content_idea.py` requires and validates `coverHeadline` for carousels (3 to 4 lines, max 18 characters per line, exactly one highlight) and prints it in the outline.
* Platform specs updated to the grain background and Poppins typography.

### 0.1.0 — 2026-11-12
* Initial specialized release for yvnalvworks technical content research.
* Integrated 5-part narrative arc, Lucide icon pairings, and zero em-dash policy.
* Integrated manual voiceover teleprompter formatting and Notion planner database synchronization.
