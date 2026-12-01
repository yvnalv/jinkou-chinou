# databro-content-ideas

Researches, validates, and structures evidence-backed Databro content ideas (carousels, short-form video scripts, articles, threads) in casual Bahasa Indonesia with mandatory source citations and content planner sync.

Domain: `creative-media` · Type: `specialized`

## When to use

Invoke with `/databro-content-ideas`, or let Claude pick it up automatically when you ask for things like:

- "Bikinin ide konten Databro hari ini tentang Agentic AI"
- "Riset topik machine learning yang lagi rame buat carousel Instagram Databro"
- "Draft script video pendek buat Databro bahas kenapa feature engineering itu penting"
- "Cariin ide konten statistik dan probabilitas buat audience pemula Databro"
- "Sinkronkan ide konten hari ini ke Notion planner Databro"

## Structure

```text
databro-content-ideas/
├── SKILL.md                                  # Core skill instructions, intake gate, and 8-part arc
├── README.md                                 # This human-facing overview
├── config/
│   └── skill.yaml                            # Manifest, policy, categories, and Notion mapping
├── references/
│   ├── CONTENT_IDEA.template.md              # Standard 8-part markdown template
│   ├── content-formulas.md                   # Proven formulas with measured results (Roadmap Listicle)
│   ├── databro-content-categories.md         # 8 editorial categories and rotation guide
│   ├── databro-voice-and-tone-guide.md       # Indonesian 'bro' tone, zero em-dash, and fact-checking
│   ├── model-agnostic-operating-guide.md     # Contract, commands and pass criteria for any model or agent
│   └── platform-format-specs.md              # Specs for Carousel, Video, Article, and Thread
├── scripts/
│   ├── format_content_idea.py                # Schema and citation validator + Markdown compiler
│   ├── next_cover_type.py                    # Cover rotation: next option from the newest content-spec.json
│   └── sync_notion_planner.py                # Notion planner block schema compiler
├── assets/
│   └── content-idea.starter.json             # Machine-readable starter data example
└── evals/
    └── evals.json                            # Trigger and behavioral evaluation cases
```

## Changelog

### 0.9.0 - 2026-12-01

- New `references/content-formulas.md`: the **Roadmap Listicle** (`roadmap-listicle`), taken from a reel that performed far above the usual Databro reel on TikTok and Instagram ("5 GitHub Repo buat jadi AI Engineer", 2026-11-30: 10.3% likes, 6.2% saves, but 1.3% completion and most viewers gone at 0:02). Structure with beat timings, the fixes the data asked for (frame 1 shows the payoff, setup at most 4.5 s, 40 to 55 s total, comment question by item 2, series follow hook), idea JSON fields (`formula`, `commentPrompt`), and a worked example.
- `scripts/format_content_idea.py`: new `formulaWarnings` for ideas that declare a `formula`. Tested: the original 78.6 s idea gets all five warnings; the worked example passes with `styleWarnings` and `formulaWarnings` both empty (about 51 s); an unknown formula is reported.
- Voiceover speed default is now **1.1x** (creator preference): about 135 wpm in the final reel; `script_seconds`, the platform specs and `skill.yaml` use it.
- Platform specs: first-2-seconds rule and mid-video comment prompt for short video.
- Evals: new roadmap-listicle case.

### 0.8.0 - 2026-11-23

- **Model agnostic**: new Operating Contract in `SKILL.md` and `references/model-agnostic-operating-guide.md` (steps with exact commands and pass criteria, fallbacks without web search, Python or Notion, tips for smaller models, a handoff prompt for other agents), so Claude, Gemini in Google Antigravity, or any other agent produce the same idea.
- New `scripts/next_cover_type.py`: picks the cover option (scene or board) from the newest delivered `content-spec.json` under `Feed/` and `Reels/` instead of a manual lookup. Tested on the real content folder (latest: the Gate KAI reel, scene, so next: board), on an empty folder, and on a missing path.
- Definition of Done adds the scripted cover choice and an honest report of sources and checks.

### 0.7.0 - 2026-11-22

- Slide visuals follow the Ink & Fill panel rule (cards only for objects, diagrams on the canvas), and any table or chart is named from `/databro-brand-motion`'s catalog: table style by content (A Grid, B Tile, C Paper, D DataFrame, E Metric, F Check matrix) and chart type by the question (15 types), with real (sourced) or illustrative numbers stated.

### 0.6.0 - 2026-11-22

- Cover plans follow the Databro **Ink & Fill** standard (approved with "Apa itu Vector Database?"): `cover` = `{coverType, tag, topic, titleLines, subline, visual}` plus `ctaHeadline` for carousels. `coverType` is `scene` (Option A) or `board` (Option B) and rotates from the last delivered post.
- Carousel ideas now need a cover plan too, not only video ideas. `scripts/format_content_idea.py` validates the new schema (type, ALL CAPS tag, 1 or 2 title lines, line length) and explains how to migrate the old `{headline, limeKeyword, hook}` plans; tested on valid, missing, old-schema and invalid plans.
- Slide visuals are described as filled ink illustrations (filled shapes, ink edges, icons inside shapes, filled pills), never outline diagrams; template, platform specs, starter JSON and evals updated.

### 0.5.0 - 2026-11-13

- Voiceover speed preference: the creator's recording is sped up **1.2x** in the final reel (range 1.1x to 1.2x), so scripts are sized at about 148 words per minute (natural ~123 wpm x 1.2).
- `scripts/format_content_idea.py` now reports `recording_seconds` (natural pace) and `script_seconds` (final reel at 1.2x), and the duration warning uses the final-reel length. Re-tested on the token reel idea.

### 0.4.0 - 2026-11-13

- New rule 7, Storytelling, Never Stiff: every piece opens with a 2 to 3 second hook (first sentence 9 words or fewer) and reads as a story (Hook, Setup, Discovery, Payoff, Takeaway + CTA) in flowing 10 to 22 word spoken sentences instead of choppy, word-by-word fact lists.
- `references/databro-voice-and-tone-guide.md` gains section 2 (hook, story arc, sentence rhythm, Indonesian AI-ish patterns to avoid, honesty inside stories, and a stiff-vs-story example from the "Apa itu AI Engineering?" reel); later sections renumbered, contents line added.
- `scripts/format_content_idea.py`: video ideas now need a story-beat `script` whose hook is 9 words or fewer; every idea is linted for stacked short sentences, colon-dictated lists, pertama/kedua enumerations, stock phrases, repeated crutches, choppy averages and definition hooks (`styleWarnings`), and reports `script_seconds` at the measured 125 wpm talent pace. Tested on the old stiff AI Engineering script (flagged), the new token reel draft (clean) and a carousel idea.
- Platform specs and the template describe the story-beat script; reels target 45 to 90 seconds.

### 0.3.0 - 2026-11-12

- New rule 6, Every Video Idea Includes a Cover: Reels, TikTok, Shorts, and YouTube ideas now carry a `cover` plan (`headline`, `limeKeyword`, `hook`, `visual`), added as part 10 of Step 2, to the Step 3 checks, the handoff question, and the Definition of Done.
- `scripts/format_content_idea.py` detects video formats from `platform` / `formatType`, refuses a video idea without a complete cover plan or with a lime keyword that is not in the headline, and renders a "Cover (video)" section. Tested on a video idea (with and without cover, bad keyword) and a carousel idea (unchanged).
- `references/platform-format-specs.md` and `references/CONTENT_IDEA.template.md` describe the cover plan and its safe area.
- `scripts/sync_notion_planner.py` no longer doubles the prefix when the title already starts with it (was `(Video) (Video) ...`).
- Removed references to files inside `databro-brand-motion` (self-contained rule): the video handoff now names the `/databro-brand-motion` command, and the persona rule points at `references/databro-voice-and-tone-guide.md`.

### 0.2.0 - 2026-11-11

- Added Full Spectrum Audience rule: content must simultaneously engage newcomers and senior engineers without dumbing down or gatekeeping.
- Codified Databro 5 Project Principles (Simplicity First, Data-Driven, Practical Use Case, Educational Value, Visual Clarity).
- Enforced strict editorial constraint: ban on tragedy-based/negative news hooks; viral hooks must be positive or neutral.
- Added Critical Gate Warning: never generate design/image content unless explicitly asked or confirmed by user.
- Updated Databro ecosystem context (Content Platform, Analytics Tools, Experimental Projects).

### 0.1.0 - 2026-11-10

- Initial release of Databro Content Ideas skill.
- Implemented mandatory upfront intake gate asking topic and platform before research.
- Implemented standard 8-part Databro content arc with verified source citations.
- Added Notion Content Planner payload synchronization script.
- Enforced strict zero em-dash rule and casual Indonesian "bro" tone.
