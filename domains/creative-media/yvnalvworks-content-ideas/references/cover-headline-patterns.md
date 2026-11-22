# yvnalvworks Cover Headline Patterns

The copy rules for carousel slide 1 **and for every reel or video cover**. Every carousel idea delivers a `coverHeadline` that follows these rules, so `/yvnalvworks-brand-motion` can render it straight onto the standard cover without rewriting.

## 1. Voice: professional yet casual

The cover is the first thing someone reads while scrolling, so it should sound like a senior engineer saying it to a colleague over coffee: confident, plain, a little curious. It should never read like a course syllabus, a textbook chapter, or a conference talk title.

**The test:** say it out loud to a friend. If it sounds like something you would actually say ("Here's how RAG turns your docs into answers"), keep it. If it sounds like a table of contents ("What AI Engineers Should Know About Ingestion and Retrieval"), rewrite it.

| Stiff (avoid) | Natural (do this) | What changed |
|---|---|---|
| What AI Engineers / Should Know / About Ingestion / and Retrieval | How RAG Turns / Your Docs Into / [[Real Answers]] | A formula frame around a concept became a verb that moves, plus "your" and a concrete result |
| Understanding / Vector / [[Embeddings]] | Why [[Refund]] and / Money Back / Mean the Same / to Your AI | A textbook label became a real example the reader recognizes |
| What CV Engineers / Should Know / About [[Model Drift]] | Why Your Model / [[Got Worse]] / Without Any / Code Changes | An abstract topic became the moment the reader has lived through |

**Stiff signs** (`format_content_idea.py` and `build_reel_package.py` warn on the first two):
* The `What [Audience] Should Know About [Concept]` frame wrapped around a concept, flow, or technique.
* Textbook words: Overview, Introduction, Fundamentals, Explained, Understanding, A Guide To, Deep Dive.
* Noun pairs with no verb ("Ingestion and Retrieval", "Architecture and Design").
* An audience label where "you" or "your" would do.

**Natural signs:**
* A verb that moves (turns, finds, breaks, costs, happens).
* "You" or "your", or a concrete object (your docs, your chatbot, the usage page).
* A small curiosity gap or a plain promise of what the reader will get.
* Everyday words around at most one technical term.

## 2. Formulas

Pick by what the post actually does. Yovan's preferred cover for an explainer is the **short topic title**: the topic named plainly, the way you would label a whiteboard ("RAG Workflow", "Edge AI Deployment"), with an optional 2 to 3 word tag that says what the slides deliver. A topic name is not a syllabus title: it has no audience frame and no textbook word. The other formulas are starting shapes, not fill-in-the-blank templates: if the result fails the out-loud test, rewrite it.

| Use for | Formula | Example |
|---|---|---|
| **Short topic title** (preferred for explainers, flows, and how-it-works posts) | `[[Topic Name]]` plus an optional short tag | [[RAG Workflow]] / End to End |
| How something works, a flow, a pipeline | `How [Thing] [Verb]s [Your X] Into [[Result]]` | How RAG Turns / Your Docs Into / [[Real Answers]] |
| A hidden mechanism behind an everyday action | `What Happens When You [[Action]]` | What Actually / Happens When / You [[Hit Send]] |
| A concept, shown through a real example | `Why [[Example]] [Surprising Fact]` | Why [[Refund]] and / Money Back / Mean the Same / to Your AI |
| Failure mode or fix | `Why Your [[Subject]] [Fails / Got Worse]` | Why Your / [[Edge Model]] / Fails in / Production |
| A named new release, tool, or paper (news) | `What [[Release]] Changes for [Audience]` or the published `What [Audience] / Should Know / About [[Release]]` | What [[TensorRT 11]] / Changes for / Edge Builders |
| Monthly roundup or news digest | `[N] [Topic] Every [Audience] [[Should Know]] in [Month Year]` | 5 Edge AI Shifts / Every Builder / [[Should Know]] / in May 2026 |
| Curated resources (papers, repos, case studies) | `[N] [Things] [[Worth Your Time]]` | 7 Eval Papers / [[Worth Your Time]] |

The "Should Know" frame is only for **named news**: a specific release, or a dated roundup. It is never for a concept, a flow, or a technique, because there it turns the cover into a syllabus title.

A bonus can go in the copy: "... (With Links)", "... With Code". The slide never gets a separate pill or badge.

**Published references** (both are news formats, which is why they use "Should Know"):

| Cover headline (as broken on the slide) | Pattern | Lime highlight |
|---|---|---|
| 3 AI Updates / Every Builder / **Should Know** / in April 2026 | Dated roundup | The promise |
| What AI Engineers / Should Know / About **Microsoft / Agent Framework** | Named release | The subject |

## 3. Rules

1. **Professional yet casual**: it passes the out-loud test in section 1. Offer 2 to 4 options, at least one of them a short topic title for explainer posts, and recommend one.
2. **Title Case**, no trailing punctuation, no emoji, no em-dashes or en-dashes.
3. **2 to 10 words**, broken by hand into **2 to 4 lines** of about 2 to 3 words (a short topic title uses 2 to 5 words on 2 lines; the sentence formulas use 6 to 10 words on 3 to 4 lines). Each line is at most **18 characters** including spaces (the cover headline is 96px; longer lines overflow). The limit is a ceiling, not a guarantee: wide letters (W, M, K, w) overflow sooner. "Should Know About" (17 characters) does **not** fit on one line; always break it as `Should Know` / `About [[Subject]]`.
4. **Exactly one highlight phrase**, marked `[[...]]`: the payoff, the promise, or the subject, whichever the eye should land on. Never highlight a filler word, and never two phrases.
5. Put the highlighted phrase on its own line(s) where possible. `\n` marks a line break and may sit inside `[[...]]` when the subject spans two lines.
6. Talk to the reader: "you" or "your" usually beats an audience label. Name an audience (AI Engineers, CV Engineers, Builders) only when the post is really only for them, and never "everyone" or "you guys".
7. Add a **time anchor** (`in April 2026`) to anything news-driven, so the post ages honestly.
8. Plain, friendly English. Exact product names keep their official casing.

## 4. JSON form

```json
"coverHeadline": "How RAG Turns\nYour Docs Into\n[[Real Answers]]"
```

A highlight that spans lines keeps the `\n` inside the markers: `"What AI Engineers\nShould Know\nAbout [[Microsoft\nAgent Framework]]"`.

`scripts/format_content_idea.py` checks the line count, line length, and the single highlight.

Reels and videos use the same field in `reel.json`; `scripts/build_reel_package.py` refuses a reel without a valid `coverHeadline` and writes `cover-spec.json` for the 9:16 cover render.

## 5. Relation to the hook

The cover headline is a promise. The `hookStatement` is the story's opening moment, told in one or two flowing sentences (see `references/yvnalvworks-voice-and-tone-guide.md`). It opens the post caption and the reel's first spoken line. It is not printed on the cover.

## 6. Series covers (`coverSubtitle`)

A multi-part series (a tutorial in 7 reels, for example) uses **one shared cover headline** for every part, so the profile grid reads as one set. Each part adds a single subtitle line under the headline:

```json
"coverHeadline": "Build a PPE\n[[Safety Tracker]]\nWith Your\nWebcam",
"coverSubtitle": "Part 3 of 7 · Teach It PPE"
```

1. Format: `Part N of M · Subject`, with a middle dot (`·`) separator, never a dash. The subject is the part's topic in Title Case.
2. One line, at most **44 characters**; no `[[highlight]]` (the lime stays on the headline).
3. The series headline follows every rule in section 3. A "Build X" tutorial headline is fine for a series when it names the result the viewer builds.
4. Single posts never get a subtitle.

`format_content_idea.py` and `build_reel_package.py` validate it; `build_reel_package.py` writes it into `cover-spec.json` as the cover slide's `subtitle`, which `/yvnalvworks-brand-motion` renders in Warm Ivory under the headline.
