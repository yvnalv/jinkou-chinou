---
name: databro-content-ideas
description: "Researches, validates, and drafts evidence-backed content ideas for Databro Studio (@databroid) across AI, data science, machine learning, Python, and statistics in casual Bahasa Indonesia ('bro' tone). Always asks upfront for the target topic and content format/platform before conducting deep factual research across papers, docs, news, and official sources. Writes every piece as a story (a 2 to 3 second hook, then natural flowing narration, never stiff fact lists) inside Databro's standard 8-part content arc (Title, Subtitle, Background Hook, Bridging Explanation, Real-World Case, Actionable Solution, Summary Insight, Closing CTA) with verified citations, adds an Ink & Fill cover plan (tag, lavender topic + cream title, subline, rotating scene or board option) to every carousel and video idea, describes visuals as filled ink illustrations, and syncs to workspace markdown and Notion content planner."
metadata:
  version: 0.9.0
---

# Databro Content Ideas : Evidence-Backed AI & Data Science Content Research

Researches, validates, and structures evidence-backed technical content ideas for **Databro Studio (`@databroid` / `@databro.id` : "Belajar Data Science")**. Translates machine learning algorithms, agentic AI breakthroughs, data science workflows, Python tricks, and pure statistics into relatable, casual Bahasa Indonesia ("bro" tone) without sacrificing mathematical rigor or technical accuracy.

Every idea follows Databro's proven 8-part content arc, strictly adheres to zero em-dashes, and enforces mandatory primary source citations (papers, docs, benchmarks, official announcements).

> [!WARNING]
> **CRITICAL GATE (Jangan Generate Image Tanpa Diminta):**
> **Jangan buat atau generate design konten image jika tidak diminta, atau tanya terlebih dahulu.**
> Skill ini berfokus secara eksklusif pada riset mendalam, penyusunan narasi 8-part arc, dan sinkronisasi ke database Notion Content Planner. Tahap visual/desain memerlukan review manusia dan tidak boleh digenerate otomatis kecuali diminta secara eksplisit oleh user.

---

## Databro Mission & Ecosystem

Databro adalah platform edukasi dan eksplorasi data science untuk membantu masyarakat Indonesia memahami data, teknologi, dan artificial intelligence secara praktis, aplikatif, dan mudah dipahami. Databro mencakup:
1. **Content Platform**: Konten edukasi data science, visualisasi data sederhana, insight berbasis data, dan tips teknologi/AI.
2. **Analytics Tools**: Dashboard analisis tren Instagram/Threads, performa konten, dan monitoring engagement.
3. **Experimental Projects**: Mini project machine learning, eksperimen AI, proyek visualisasi data publik, dan automation tools.

### 5 Project Principles
1. **Simplicity First**: Semua konten dan tools harus mudah dipahami bahkan oleh orang yang baru mengenal data science.
2. **Data-Driven**: Semua insight yang dibagikan harus berbasis data atau eksperimen nyata.
3. **Practical Use Case**: Fokus pada contoh nyata penggunaan data science di kehidupan sehari-hari dan industri.
4. **Educational Value**: Setiap konten harus memberikan nilai pembelajaran nyata.
5. **Visual Clarity**: Visualisasi data harus jelas, elegan, dan tidak membingungkan.

---

## Target Audience : The Full Spectrum Rule

Databro melayani audiens yang membentang dari orang awam dengan nol latar belakang teknis, pemula/mahasiswa IT, hingga data scientist dan AI engineer senior.

* **The Simultaneous Read Rule**: Setiap konten dibaca oleh pemula dan engineer senior secara bersamaan.
* **Non-Intimidating Delivery**: Hindari jargon yang tidak dijelaskan. Buka dengan hook dan analogi relatable dari kehidupan sehari-hari. Definisikan istilah teknis dengan bahasa awam saat pertama kali muncul.
* **Substantive Rigor**: Konten di balik analogi harus tetap akurat secara matematis dan substantif agar engineer senior tetap merasa kredibel dan ter-engage (istilah tepat, mekanisme asli, tanpa simplifikasi keliru).
* **The "Bro" Tone Bridge**: Gaya santai *"bro"* dan hook relatable adalah jembatan yang membuat akurasi teknis terasa ramah. Jangan pernah korbankan akurasi demi kesan santai, atau sebaliknya.

---

## Editorial Constraints

* **Strict Ban on Tragedy/Negative News Hooks**: Dilarang keras memakai berita duka, tragedi, kecelakaan, atau isu bernuansa emosional negatif sebagai hook konten.
* **Positive or Neutral Viral Hooks**: Hook viral harus terasa natural, bernada positif atau netral, dan terhubung secara organik ke edukasi data science atau AI.
* **Indonesia Contextualization**: Hubungkan tren AI global ke lanskap lokal Indonesia (adopsi AI nasional, survei gaji, data publik BPS/SaaS lokal, evolusi role Data Analyst menjadi AI Orchestrator).

---

## When to Use

- Use when planning daily or weekly content for Databro social channels (Instagram, Threads, LinkedIn, TikTok, X).
- Use when exploring fresh AI news, papers, and agentic trends from the past 24 to 48 hours to create timely educational posts.
- Use when drafting step-by-step data science tutorials, chart reading guides, or Python code tips.
- Use when preparing content briefs before producing Remotion videos with `/databro-brand-motion`.
- Use when populating or updating the user's Notion "📆 Databro Content Planner" database.

## When Not to Use

- Do not use for writing production Remotion code or rendering motion graphics (use `/databro-brand-motion` or `/the-motion-designer` instead).
- Do not use for generating design images/Canva assets unless the user explicitly asks for visual design.
- Do not use for corporate B2B enterprise software topics outside Databro's niche (use `/glm-brand-motion` for GLM Systems / Exact ERP).
- Do not use for raw tabular data analysis or building ML pipelines (use `/exploratory-data-analysis` or `/the-ml-engineer`).

---

## Operating Contract (any model, any agent)

This skill must give the same result in Claude Code, Google Antigravity, or any other agent, with any capable model. Read `references/model-agnostic-operating-guide.md` first and follow it literally:

1. Read `SKILL.md` and the voice guide before writing; do not work from memory.
2. Stop for the user at every gate: intake, research summary, drafted idea, design handoff.
3. Build the idea from `assets/content-idea.starter.json`; set the cover option with `scripts/next_cover_type.py`.
4. Validate with `scripts/format_content_idea.py` until `status` is `ok` and `styleWarnings` is `[]`, and paste the result.
5. Every number has a primary source or is labeled as Databro's own test or an illustration.
6. Report the sources, the checks that ran, and anything not verified.

---

## Bundled Resources

| Path | Purpose & When to Open |
|---|---|
| `references/CONTENT_IDEA.template.md` | Standard 8-part markdown schema. Open when drafting and formatting the final content output. |
| `references/databro-content-categories.md` | The 8 core editorial categories and rotation guide. Open to review topic scopes or pick fresh angles. |
| `references/databro-voice-and-tone-guide.md` | Open before writing any copy: Indonesian "bro" tone, the storytelling voice (2 to 3 second hook, story arc, sentence rhythm, AI-ish patterns to avoid, a worked stiff-vs-story example), technical English terms, zero-em-dash rule, and fact-checking policy. |
| `references/platform-format-specs.md` | Constraints for Carousels (4:5), Short-form video (9:16), LinkedIn articles, and X threads. |
| `references/content-formulas.md` | Open when the topic is a list of resources, tools, or steps toward a goal: the proven **Roadmap Listicle** formula (`roadmap-listicle`) with its measured results, beat timings (40 to 55 s, setup at most 4.5 s, payoff in frame 1, comment question by item 2), idea JSON fields, a worked example, and the checks behind `formulaWarnings`. |
| `scripts/format_content_idea.py` | Validates required fields, citations, zero em-dashes, the video cover plan, and the video `script` (hook of 9 words or fewer); reports `styleWarnings` for AI-ish writing, `formulaWarnings` when the idea declares a proven `formula`, `recording_seconds` (natural pace, about 125 wpm) and `script_seconds` (the final reel, with the recording sped up 1.1x): `python <skill-dir>/scripts/format_content_idea.py --input <file.json> --output <file.md> --json`. |
| `scripts/sync_notion_planner.py` | Compiles Notion block schema and properties for the Databro Content Planner database: `python <skill-dir>/scripts/sync_notion_planner.py --input <file.json> --dry-run`. |
| `assets/content-idea.starter.json` | JSON schema starter showing the exact field layout and structure. |
| `references/model-agnostic-operating-guide.md` | Open first when running in any agent or with any model: the contract, steps with commands and pass criteria, fallbacks for missing capabilities, tips for smaller models, the handoff prompt. |
| `scripts/next_cover_type.py` | Picks the cover option for the next carousel or reel from the newest delivered `content-spec.json`: `python <skill-dir>/scripts/next_cover_type.py "<OneDrive>/03. Databro/Contents/Instagram"` (prints JSON with `next`). |

---

## Workflow

### Step 0 : The Mandatory Upfront Intake Gate (Always Ask First)

Never jump straight into researching or generating an idea without user confirmation. Always prompt the user upfront with three clear questions:

1. **Target Topic or Category Angle**:
   - Machine Learning Concepts (algorithms, loss functions, evaluation)
   - Data Science Workflow (EDA, cleaning, visualization, feature engineering)
   - AI News & Trends (Agentic AI, model releases, papers from past 24-48h)
   - RAG & LLM Techniques (Vector DBs, chunking, embeddings, rerankers)
   - Pure Math & Statistics (Probability, distributions, hypothesis testing)
   - Hands-on Tutorials / How-To (Python snippets, chart interpretation)
   - Real-World Datasets (Indonesian data, salary surveys, benchmarks)
   - Applied Domain Analytics (Business, fintech, health, marketing cases)
   - Or: Specific topic requested by user / "Surprise me with fresh 24h trends"
2. **Target Platform & Content Format**:
   - Instagram / LinkedIn Carousel (8-part slide breakdown, 4:5 ratio)
   - Short-Form Video Script (TikTok / Reels / Shorts 9:16 with motion cues)
   - LinkedIn Article / Long-Form Technical Essay
   - X / Threads Technical Thread
3. **Output Destination**:
   - Dated workspace Markdown file (`outputs/content-idea-YYYY-MM-DD.md`)
   - Notion Content Planner database (`📆 Databro Content Planner`)
   - Both

---

### Step 1 : Fact-Based Deep Research (Zero Assumption)

Once the user confirms the topic and format:
1. **Search Authoritative Sources**:
   - For AI news & trends: Check arXiv papers, official lab releases (Anthropic, DeepMind, OpenAI, Meta), GitHub trending repositories, and official engineering blogs.
   - For real-world datasets: Inspect Kaggle dataset documentation, BPS Indonesia reports, Stack Overflow Developer Surveys, Strava reports, or official company tech blogs.
   - For statistical/math concepts: Review standard statistical definitions and derivations.
2. **Extract Concrete Evidence**:
   - Record exact benchmark numbers, architectural components, paper findings, or dataset columns.
   - Collect exact source URLs. Never fabricate or assume statistics or performance claims.

---

### Step 2 : Compose the 8-Part Databro Narrative Arc

Draft the idea adhering strictly to Databro's proven 8-part content arc (`references/CONTENT_IDEA.template.md`), and **write every part as a story, not a list of facts** (`references/databro-voice-and-tone-guide.md`, section 2):

* **Hook first**: the opening line is a hook of 9 words or fewer (2 to 3 seconds spoken) that opens a question or surprise; the story later pays it off.
* **Story arc**: Hook (0 to 3 s) -> Setup (an everyday moment) -> Discovery (how it really works, facts told as things that happen) -> Payoff (answers the hook) -> Takeaway + CTA.
* **Proven formula first**: when the topic is a set of resources, tools, or steps toward a goal ("5 repo buat jadi AI Engineer"), use the Roadmap Listicle in `references/content-formulas.md` and set `"formula": "roadmap-listicle"` plus `commentPrompt` in the idea JSON. It performed far above the usual Databro reel (6.2% saves), and its checks encode what the data said to fix (frame 1 shows the payoff, setup at most 4.5 s, 40 to 55 s total, comment question by item 2).
* **Natural rhythm**: flowing spoken sentences of about 10 to 22 words joined by *karena, jadi, makanya, ternyata, padahal*; at most one short punch line per beat; no colon-dictated lists, no "pertama/kedua/ketiga" in voiceover, no stock phrases.

1. **Part 1 : Title / Headline**: Short, punchy concept name in Indonesian + English terms.
2. **Part 2 : Subtitle / Framing Question**: One-line hook question setting up the immediate "why".
3. **Part 3 : Background & Relatable Friction**: 2 to 3 sentences describing a real everyday friction in casual Indonesian ("bro" tone).
4. **Part 4 : Bridging Explanation & Core Concept**: Crystal-clear definition structured as a Markdown comparison table, ASCII flow, or concise bullets.
5. **Part 5 : Real-World Case Study & Benchmark Numbers**: Authentic production scenario, company case, or paper experiment numbers proving why the concept matters.
6. **Part 6 : Actionable Solution / Future Knowledge**: Practical takeaway: clean Python code snippet, step-by-step workflow, or tool recommendation.
7. **Part 7 : Summary Pull-Quote**: One memorable, quotable takeaway pull-quote.
8. **Part 8 : Closing Call-to-Action (CTA)**: Engagement hook tailored for the platform ("Save dulu buat nanti, jangan lupa share ke teman-teman kamu ya bro!").
9. **Evidence & Sources**: Mandatory list of verified URLs or "Source: Evergreen fundamentals".
10. **Cover (carousels and videos)**: Plan an Ink & Fill `cover` object: `coverType` (`scene` = Option A, an everyday object showing the topic's UI; `board` = Option B, the core idea drawn on a cream board; use the one the last delivered post did not use: run `scripts/next_cover_type.py` and take its `next`), `tag` (ALL CAPS category, e.g. `KONSEP DASAR`, `STUDI KASUS`), `topic` (the lavender first title line, the topic term), `titleLines` (1 or 2 cream lines that finish the promise, at most about 18 characters each), `subline` (cream sentence, at most 2 lines), `visual` (the scene or board, described as filled objects with ink edges, never outline diagrams), and for carousels `ctaHeadline` (the CTA end slide question, at most 2 lines). The cover is what the profile grid and feed preview show, so it must sell the post on its own. `scripts/format_content_idea.py` refuses a carousel or video idea without it. Describe every slide visual the same way (filled cream or brand-color shapes, icons inside shapes, filled pills), because `/databro-brand-motion` renders everything in its Ink & Fill style. When a slide needs a table or chart, name it from that skill's catalog: the table style by content (A Grid default, B Tile for a versus with a winner, C Paper as an object, D DataFrame for dataset rows, E Metric for scores, F Check matrix for features) or the chart type by the question (line, area, column, ranking, grouped, 100% segmented, donut, histogram, box plot, scatter, correlation heatmap, confusion matrix, distribution curve, ROC/PR, stat tiles), and say whether its numbers are real (with source) or illustrative.
11. **Script (video formats only)**: a `script` list of story beats, each `{beat, voiceover, visual}` with `beat` in `hook`, `setup`, `discovery`, `payoff`, `takeaway`, `cta`. The first beat is the hook (first sentence 9 words or fewer). Every beat gets one concrete visual idea for the animation. Aim for 45 to 90 seconds of final reel (40 to 55 seconds for the Roadmap Listicle). The creator records at about 123 to 125 words per minute and the voice is sped up **1.1x** in the reel (the creator's preference since 2026-12-01; 1.2x only when asked), so the final pace is about 135 words per minute: roughly 100 to 200 spoken words (90 to 125 for the Roadmap Listicle).

---

### Step 3 : Formatting & Validation

1. Save the idea structured as a JSON file or use `scripts/format_content_idea.py`.
2. Run validation:
   ```bash
   python <skill-dir>/scripts/format_content_idea.py --input <path/to/idea.json> --output outputs/content-idea-YYYY-MM-DD.md
   ```
3. Confirm that:
   - All 8 parts are fully fleshed out.
   - Zero em-dashes (`—`) or en-dashes (`–`) exist in the text.
   - All cited links are active, primary sources.
   - Tone is non-intimidating to beginners yet rigorous enough for senior engineers.
   - Carousel and video ideas include a complete Ink & Fill cover plan (coverType, tag, topic, titleLines, subline, visual).
   - The formatter reports **zero `styleWarnings`** and, for video, a hook within 9 words and `script_seconds` between 45 and 90. Read every spoken line out loud in your head and rewrite anything that sounds like a list being read.

---

### Step 4 : Content Planner Synchronization

If the user requested Notion synchronization:
1. Run `python <skill-dir>/scripts/sync_notion_planner.py --input <path/to/idea.json> --dry-run` to compile the Notion API page schema.
2. Map fields to the "📆 Databro Content Planner" database (`collection://23e15afd-b3c1-81b6-8bdc-000bba4d54c4`):
   - **Name**: `(Post) Title` (or `(Video)`, `(Article)`, `(Thread)`)
   - **Status**: `Idea 💡`
   - **Platform**: `Instagram` / `Linkedin` / `TikTok` / `Tweet` / `Blog Post`
   - **Post Type**: `Post` / `Video` / `Article` / `Thread`
   - **Category**: `Education` / `Tutorial` / `Study Case` / `Insights`
   - **Assign**: `["9021b873-2895-42d9-b8ec-44eb292dbae1"]` (Yovan Alvianto)
   - **Page Body**: Full 8-part content breakdown and source citations.
3. Present the compiled output and file path to the user.

---

### Step 5 : Optional Handoff (Always Ask First Before Design)

If the user approves the idea:
- Ask the user first: *"Ide konten ini sudah masuk ke Notion Content Planner bro. Apakah kamu mau kita buatkan desain carousel-nya, atau video Remotion-nya (lengkap dengan cover-nya) lewat `/databro-brand-motion`?"*
- **Never generate visual design/images without confirmation.**

---

## Rules

### 1. Mandatory Upfront Gate (Always Ask First)
* Never jump directly to researching or generating a content idea without first asking the user the 3 intake questions (Topic, Platform, Destination).

### 2. Strict Fact-Based Research (Zero Assumption)
* Never guess, assume, or hallucinate benchmark scores, paper citations, or company metrics.
* Every claim must be supported by an authentic primary source URL (paper, official docs, dataset repository, or verified tech blog).
* Pure math fundamentals and basic Python syntax can cite `"Source: Evergreen fundamentals"`.

### 3. Absolute Ban on Em-Dashes (`—`)
* Strictly zero em-dashes (`—`) or en-dashes (`–`) across all titles, copy, markdown files, and Notion entries. Use colons (`:`), hyphens (`-`), or parentheses.

### 4. Databro Voice and Tone Integrity (Pronoun Guardrails)
* **Strict Pronoun Ban**: NEVER use `"Lu"`, `"Lo"`, `"Loe"`, or `"Gue"`. They are strictly prohibited.
* **Required Second-Person Address**: Always use `"Kamu"` (*"model ML kamu"*, *"laptop kamu"*, *"biar kamu gak bingung"*), or `"Anda"` for enterprise contexts, and `"Kalian"` for the community.
* **Collaborative First-Person**: Use `"Kita"` (*"Yuk kita coba"*, *"Kita cek di terminal"*).
* **The "Bro" Salutation**: `"Bro"` is an energetic brand greeting and closing punctuation (*"Bro, tahu nggak sih..."*, *"Belajar bareng Databro!"*), NOT a replacement for the pronoun "lo". Always pair with "kamu" (*"Bro, model ML kamu..."*).
* Follow the voice rules in `references/databro-voice-and-tone-guide.md`.
* Standard technical terms remain in English (`feature engineering`, `data leakage`, `embeddings`, `vector search`, `overfitting`).
* High signal-to-noise ratio: crisp Markdown tables and concrete numbers instead of generic motivational fluff.

### 5. Critical Warning: No Automatic Image/Design Generation
* **Do NOT generate design images, slides, or Canva assets automatically.** Always ask or wait for the user's explicit request.

### 6. Every Carousel and Video Idea Includes a Cover
* Any carousel, Reels, TikTok, Shorts, or YouTube idea ships with an Ink & Fill cover plan (Step 2, part 10), with the option (scene or board) rotated from the last delivered post. Plan it together with the slides or script.
* Cover text follows the same rules: zero em-dashes, "kamu/kita", the topic term as the lavender first line, and it matches the first line of the post caption.

### 7. Storytelling, Never Stiff
* Every piece (reels, carousel, caption, article, thread) opens with a 2 to 3 second hook and then reads like a person telling a story, never like an AI dictating facts word by word. Short choppy sentences, colon reveals, mechanical enumerations, and stock phrases are rewritten until the formatter reports zero `styleWarnings`.
* Facts stay exact inside the story: measured numbers name their source, first-person anecdotes are true, and illustrations are marked as illustrations.

---

## Definition of Done

A task run of `databro-content-ideas` is complete when:
1. The user was asked upfront for the topic and platform format, and provided input or selected an option.
2. Topic facts, numbers, and case studies were verified against primary sources.
3. Content conforms to the Full Spectrum rule (approachable for beginners, credible for seniors) and respects editorial constraints (no negative/tragedy news hooks).
4. The idea was composed across all 8 parts of the Databro narrative arc with verified citations and zero em-dashes.
5. Output was validated and saved as a dated Markdown file (`outputs/content-idea-YYYY-MM-DD.md`).
6. If requested, Notion planner schema was compiled or synced to the user's database.
7. Carousel and video ideas include an Ink & Fill cover plan (coverType rotated, tag, topic, titleLines, subline, visual); video ideas also include a story-beat `script` with a hook of 9 words or fewer.
8. Copy reads as a story with zero `styleWarnings` from the formatter, and zero `formulaWarnings` when the idea declares a `formula`.
9. User was asked before proceeding to visual design generation.
10. The cover option came from `scripts/next_cover_type.py`, and the report lists the sources, the formatter result, and anything not verified.
