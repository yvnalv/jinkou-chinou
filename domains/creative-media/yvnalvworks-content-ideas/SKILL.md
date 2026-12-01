---
name: yvnalvworks-content-ideas
description: "Researches, validates, and drafts evidence-backed content ideas for yvnalvworks across AI Engineering, Computer Vision, Edge Systems, and Software Architecture, in casual, easy English, like a smart friend explaining over coffee (plain words, contractions, a little native slang), opening with a 2 to 3 second hook and staying technically exact. Asks upfront for topic and platform, researches primary sources, then offers angles before drafting. Uses proven formulas such as the Roadmap Listicle (an ordered path of free resources, 40 to 55 s, payoff in frame 1, comment question by item 2) with formula checks, and plans walkthrough reels from real screen captures (version A panel frame or B full flow). Writes carousel outlines with a professional yet casual cover headline (one lime phrase), reel scripts with a voice sped up 1.1x, teleprompter guides, natural-phrase captions and post captions, and syncs to the yvnalvworks Content Planner in Notion."
metadata:
  version: 0.11.0
---

# yvnalvworks Content Ideas: Evidence-Backed Technical Storytelling

Researches, validates, and structures evidence-backed technical content ideas for **yvnalvworks (Yovan Alvianto : yvnalvworks.com / `@yvnalvworks`)**. Turns AI systems engineering, edge computer vision, foundation models, latency work, and high-performance software into **friendly stories that are easy to follow**: a moment the viewer recognizes, the problem, the turn, the lesson, and the next step.

Every idea is written in **casual, easy English, like a smart friend explaining something over coffee**: full, connected sentences, plain words, contractions, jargon explained in a few words, a little native slang now and then, and no stiff fragments. The facts stay exact, every claim has a primary source (papers, docs, benchmarks, official announcements), and em-dashes stay banned. The full voice rules are in `references/yvnalvworks-voice-and-tone-guide.md`.

> [!WARNING]
> **CRITICAL GATE (No Unrequested Visual Generation):**
> Do not generate slide images, Figma files, or video compositions unless explicitly instructed by the user.
> This skill focuses on deep factual research, storytelling structure, teleprompter voiceover scripting, and syncing to the yvnalvworks Content Planner in Notion. Visual rendering is handled through `yvnalvworks-brand-motion` or manual approval.

---

## When to Use

* When drafting carousel or reels content ideas for `@yvnalvworks` or `yvnalvworks.com`.
* When planning, outlining, or scripting engineering stories on AI systems, edge computer vision, MLOps, or Python/systems performance.
* When writing post captions, teleprompter voiceover scripts, and timestamped closed captions (`.srt` and `.json`) for Yovan's manual voice recording.
* When the topic is a list of resources, tools, or steps toward a goal ("5 repos to become an AI engineer", "the order to take a free course"): use the Roadmap Listicle formula.
* When planning a walkthrough reel from real screen captures (a repo, docs page, or demo shown live) for `/yvnalvworks-brand-motion`.
* When synchronizing approved content topics into the `yvnalvworks Content Planner` in Notion.

## When NOT to Use

* Do not use for Databro Studio content (use `/databro-content-ideas` instead).
* Do not use for GLM Systems enterprise marketing (use `/the-motion-designer` or GLM skills instead).
* Do not use for automated image/video rendering without prior confirmation (use `/yvnalvworks-brand-motion` once the script or outline is approved).

---

## Bundled Resources

| Path | Purpose & When to Load |
|---|---|
| `references/yvnalvworks-voice-and-tone-guide.md` | Open before writing any copy: the "smart friend over coffee" voice and its three tests, the five story beats, sentence rhythm, plain-word swaps, light slang rules, caption rules, and before/after examples. |
| `references/content-formulas.md` | Open when the topic is a list of resources, tools, or steps toward a goal: the proven **Roadmap Listicle** (`roadmap-listicle`) with its measured results (from Databro, a hypothesis on yvnalvworks), beat timings (40 to 55 s, setup 4.5 s or less, payoff in frame 1, comment question by item 2), the `reel.json` fields (`formula`, `commentPrompt`, `beat`, `capture`, `video.variant`), a worked example, and the checks behind `formulaWarnings`. |
| `references/cover-headline-patterns.md` | Open when writing any carousel or reel cover: the professional-yet-casual voice and out-loud test (section 1), stiff vs natural examples, formulas by post type, line-break and highlight rules, `coverHeadline` JSON form, and the series `coverSubtitle` (section 6). |
| `references/CONTENT_IDEA.template.md` | Standard markdown outline for story-driven carousels and reels companion scripts. |
| `references/yvnalvworks-content-pillars.md` | Detailed breakdown of the 4 core engineering pillars and acceptable topic scopes. |
| `references/platform-format-specs.md` | Resolution, aspect ratios, safe zones, slide counts, durations, and caption format for Instagram Feed and Reels. |
| `scripts/format_content_idea.py` | Deterministic CLI tool to validate and format content idea JSON into clean markdown (`python scripts/format_content_idea.py <file.json>`). |
| `scripts/build_reel_package.py` | Builds a reel package from one `reel.json`: `reels-script.txt`, `teleprompter-voiceover-guide.txt`, `captions.srt`, `captions.json`, `content-spec.json` (with `formula`, `commentPrompt`, `video.variant`, and each scene's `beat` and `capture`), and `cover-spec.json` (the 9:16 cover for `/yvnalvworks-brand-motion`). Requires a valid `coverHeadline`; a series part adds `coverSubtitle` (`Part N of M · Subject`). Keeps captions that are already aligned to a recorded voiceover (`video.voiceover.captionsAligned`) unless `--force-captions`. Enforces captions = spoken words, sentence case, 3 to 9 words and 48 characters per cue, no dashes, and the hook (first sentence 8 words or fewer). Times the reel at the recording pace (`wpm`, 140) sped up `voSpeed` (1.1). Reports `styleWarnings` (AI-ish writing, stiff words, no contractions) and `formulaWarnings` (`python <skill-dir>/scripts/build_reel_package.py <reel.json> [--out <dir>]`; prints JSON with `durationSeconds`, `recordingSeconds` and `inTarget`). |
| `scripts/sync_notion_planner.py` | Builds the Notion properties for `📆 yvnalvworks Content Planner` from a content idea JSON or `reel.json`, and with `--markdown` writes a Markdown handoff file (database, properties table, and optional page body from `--body`) for a tool that has Notion access (`python <skill-dir>/scripts/sync_notion_planner.py <file.json> [--markdown <handoff.md>] [--body <content.md>]`). |
| `assets/content-idea.starter.json` | Sample starter JSON payload illustrating valid structure and fields. |
| `assets/reel.starter.json` | Sample story `reel.json` for `build_reel_package.py`: scenes with beat, spoken line, caption cues, on-screen text, visual plan, emphasis, Lucide icons, and sources. |
| `assets/reel.roadmap.starter.json` | Sample Roadmap Listicle `reel.json` (a free course ordered into five steps, version A walkthrough): `formula`, `commentPrompt`, `video.variant`, and a `capture` plan per scene. Passes with zero `formulaWarnings`. |

---

## Brand Persona & Core Pillars

**yvnalvworks** represents Yovan Alvianto, an AI & Computer Vision Systems Engineer building production-grade intelligence at the intersection of high-performance software, edge computing, and reliable AI architectures. On camera and in captions he sounds like a friendly senior engineer telling a story, not a spec sheet.

### The 4 Content Pillars

1. **AI Engineering & LLM Systems**
   - Golden eval test suites before model selection
   - Non-deterministic error compounding in autonomous agents
   - Strict Pydantic / JSON schema locks and latency budgets
   - Semantic caching, prompt minimization, and small language model (SLM) routing

2. **Computer Vision & Edge AI**
   - High-throughput camera pipelines (GStreamer, DeepStream, V4L2)
   - Real-world distribution shifts, sensor noise, glare, and shadow invariants
   - Edge acceleration on NVIDIA Jetson, Hailo NPUs, TensorRT, and ONNX Runtime
   - Slice audits over aggregate metrics (why 98% mAP models fail in production)

3. **Production Machine Learning & MLOps**
   - Feature stores, continuous retraining loops, and automated data curation
   - High-entropy failure mining from production telemetry
   - Calibration, reliability diagrams, and out-of-distribution detection

4. **High-Performance Software Engineering**
   - Python 3.14+ performance, memory profiling, and C++/Rust extensions
   - Asynchronous concurrency, message queues, and low-latency IPC
   - Clean architectural boundaries, system design, and pragmatic trade-offs

---

## 6 Editorial Principles

1. **Hook first, then a story**: The first sentence is a hook of 8 words or fewer (2 to 3 seconds) that opens a question; the rest is a story that closes it. Facts live inside the story as things that happen, never as a row of statements.
2. **A smart friend over coffee, not a model**: Flowing spoken sentences of 12 to 22 words that carry cause and consequence ("because", "so", "which is why"), at most one short punch per part, "you" and contractions, plain words over formal ones, jargon explained in under 10 words the first time, and one or two bits of light native slang per reel at most. Never stack short sentences, and avoid the AI-ish patterns in the voice guide (section 5).
3. **Accurate, never hyped**: Simplify the words, never the facts. No hype words. Every claim traces to a primary source.
4. **Systems over models**: Models are just components. The interesting part is evaluation, data, latency, cost, and architecture.
5. **English only, zero em-dashes**: No Indonesian and no text-speak (ngl, tbh); light spoken slang is fine in small doses. Never use em-dashes (`—`) or en-dashes (`–`); use commas, colons, parentheses, or a new sentence.
6. **Human voiceover only**: Never synthesize an AI voice. Always provide a teleprompter guide and natural-phrase, sentence-case closed captions for manual recording.

---

## Story Structure

Reels run **Hook (0 to 3 s) → Setup → Discovery → Payoff → Takeaway + CTA (last ~10 s)**, as long as the story needs and under 3 minutes; the payoff answers the hook. When the topic is a list of resources or steps toward a goal, use the **Roadmap Listicle** instead (`references/content-formulas.md`): payoff shown in frame 1, a setup of 4.5 s or less, one checkable proof per item, a comment question by item 2, the best item last, and 40 to 55 s in total. Carousels use the same arc across slides. Full rules, the AI-ish pattern list, and a worked stiff-vs-story example: `references/yvnalvworks-voice-and-tone-guide.md`. The five beats below map onto it.

1. **The moment (Slide 1 / Cover + Hook)**: The slide shows the `coverHeadline`, a professional yet casual headline (it passes the out-loud test, never a syllabus title such as "What AI Engineers Should Know About Ingestion and Retrieval"; for explainers, prefer a short topic title such as "[[RAG Workflow]] / End to End") in 2 to 4 hand-broken lines with exactly one `[[lime]]` phrase, following `references/cover-headline-patterns.md`. The `hookStatement` is a relatable moment told in one or two flowing sentences (e.g., "You build a quick AI demo, it works on the first try, and everyone is excited. Then real users show up."). It opens the caption and the reel.
2. **The problem**: What goes wrong in practice and why it matters, told as what happens to the viewer, not as an "anti-pattern" label.
3. **The turn (how it actually works)**: The idea that changes the picture, often a simple framework or breakdown with Lucide 2px monoline icons. Each item reads as a short natural sentence.
4. **The lesson**: The rule in plain words, with the reason behind it (e.g., "If a few lines of code and one good prompt can solve it, you probably don't need an agent yet.").
5. **The next step + CTA**: One concrete thing to try, then a warm call to action linking to `yvnalvworks.com/projects` or the article.

Carousels run 5 to 10 slides; a beat can span more than one slide.

---

## Workflow

### Step 1: Upfront Intake Gate
Confirm with the user:
1. Target pillar and topic angle.
2. Target platform (Instagram Carousel 4:5, Instagram Reels 9:16, LinkedIn Article).
3. Output path and Notion sync option. Content is grouped by month: `C:\Users\yvnal\OneDrive\04. yvnalvworks\Contents\Instagram\[MM. Month YYYY]\{Feed|Reels|Series}\[YYMMDD] Title\` (for example `11. November 2026\Reels\[261113] How LLM Tokens Are Counted\`). Shared brand files stay in `Contents\Assets\` and `Contents\Voiceover\`. A multi-part series gets one folder under `Series\`:

   ```text
   [YYMMDD] Series Title\
     _Plan\      series plan, sources, shot list, schedule, Notion handoff
     _Assets\    photos\ cutouts\ graded\ video\ graphics\ + LICENSES.md
     _Code\      runnable project code for tutorials
     _Cover\     shared series cover spec and per-part renders
     Part N - Subject\  Reel\ Carousel\ Footage\ Voiceover\ Render\
   ```

### Step 2: Technical Research & Evidence Verification
- Search official documentation, ArXiv papers, GitHub repos (stars, license, last update, from the GitHub API with the date), and engineering benchmarks. Open the real pages a walkthrough would show, so every proof on screen is something viewers can check.
- Verify empirical numbers and extract the principles worth telling.
- **Angles gate.** Before drafting, show the user 2 or 3 angles in a table (angle, formula or story, hook line, the proof on screen, key sources) and recommend one. Draft only the angle they pick. A follow-up to a posted reel stands on its own: never say "yesterday's video" in the title or hook.

### Step 3: Draft the Story
- Open `references/yvnalvworks-voice-and-tone-guide.md` and map the research onto the five beats before writing a sentence.
- For a series: every part reuses one shared `coverHeadline` and adds `coverSubtitle` (`Part 3 of 7 · Teach It PPE`), per `references/cover-headline-patterns.md` section 6.
- For carousels: Write the `coverHeadline` from `references/cover-headline-patterns.md` (offer 2 to 4 options from different formulas, including a short topic title for explainers, with line breaks and the highlight marked, and recommend one; reserve "Should Know" for named releases and dated roundups), then draft the slides as flowing story beats with Lucide icon recommendations, plus the post caption.
- For a Roadmap Listicle: start from `assets/reel.roadmap.starter.json`, set `formula`, `commentPrompt`, a `beat` on every scene, a `capture` plan for each walkthrough scene, and `video.variant` (`A` panel frame for lists and roadmaps, `B` full flow for live demos and flows, or `both` for an A/B test; ask the user when the content type doesn't decide it). `build_reel_package.py` must report **zero `formulaWarnings`**.
- For reels: Write `reel.json` in the reel folder (start from `assets/reel.starter.json`): a `coverHeadline` (every reel or video gets a cover, written with the same formulas and rules as carousel covers in `references/cover-headline-patterns.md`; offer 2 to 3 options), a conversational spoken script (as long as the story needs, under 3 minutes, recorded at about 140 words per minute and sped up 1.1x in the reel), caption cues in sentence case cut at breath groups (3 to 9 words, max 48 characters, up to two lines), and for every scene a **visual plan**: one concrete animated metaphor per story beat (a product mockup for the moment, a breaking chart or wrong answer for the problem, a step rail or app-style icon tiles for the turn, a transformation such as a line bending into a loop for the lesson, an avatar end card for the CTA), with Lucide icon names and no third-party logos. The teleprompter guide asks for one take per scene so `/yvnalvworks-brand-motion` can sync the voice later. Then run `python <skill-dir>/scripts/build_reel_package.py <reel.json>` to generate the script, teleprompter guide, captions, and spec, and write `caption.txt`. The video itself is made with `/yvnalvworks-brand-motion`.
- Read every spoken line out loud in your head and run the coffee test (voice guide, section 1). Rewrite anything that sounds like a list of facts or a paper. `build_reel_package.py` must report the hook within 8 words and **zero `styleWarnings`** (stacked short sentences, choppy average, stock phrases, stiff words, no contractions) before handing over.
- Validate with `python <skill-dir>/scripts/format_content_idea.py <file.json>` before handing over.

### Step 4: Notion Content Planner Sync
- Register entry into the `📆 yvnalvworks Content Planner` database (`5a915afd-b3c1-8274-836c-87fe398765ee`). Use the connected Notion MCP first: build the properties with `python <skill-dir>/scripts/sync_notion_planner.py <file.json>`, fetch the database to read its current property names and options, then create the page with the full idea as its body and give the user the link.
- When this session has no Notion tool (or the user asks for it), deliver a Markdown handoff instead: run `scripts/sync_notion_planner.py <file.json> --markdown <handoff.md> --body <content.md>` per entry and save the files next to the content (a series keeps them in `_Plan\`), so the user can pass them to a tool that has Notion access.

---

## Definition of Done

A task run of `yvnalvworks-content-ideas` is complete when:
1. Upfront intake gate questions were confirmed with the user.
2. Topic was verified with primary technical sources and benchmark citations.
3. Copy opens with a hook of 8 words or fewer and reads as a flowing story whose payoff answers the hook, in casual, easy English (passes the coffee and newcomer tests): zero style warnings, jargon explained, zero em-dashes. A reel that declares a `formula` has zero formula warnings.
4. Carousels carry a `coverHeadline` that passes the cover rules (professional yet casual with no stiff-cover warnings, 2 to 4 lines, max 18 characters per line, exactly one highlight).
5. Reels ship `reel.json` (with a valid `coverHeadline`) plus the generated teleprompter guide, script with a visual plan per scene, sentence-case natural-phrase captions (`.srt` and `.json`), spec, `cover-spec.json`, and a post caption.
6. Output was saved to the month folder on OneDrive (`Contents\Instagram\[MM. Month YYYY]\...`); series parts share one cover headline with a valid `coverSubtitle`.
7. Topic was registered in the Notion Content Planner database, or a Markdown handoff file was delivered for it.
