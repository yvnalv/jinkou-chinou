# Platform Format Specifications

This reference provides technical constraints and structural guidelines for tailoring Databro content across different social media platforms.

---

## 1. Instagram & LinkedIn Carousel (Primary Format)

- **Canvas Aspect Ratio**: `4:5` (1080x1350px) for Instagram Feed, `1:1` or `4:5` for LinkedIn.
- **Slide Count**: Typically 7 to 9 slides (Standard: 8-part arc).
- **Slide Breakdown**:
  - Slide 1: Cover in Ink & Fill: outlined teal tag, lavender topic + cream title, subline, and a scene (Option A) or board (Option B) on the teal scribble, rotated from the last post.
  - Slide 2: Background / Problem setup (Relatable tension).
  - Slide 3: The Big Shift / Core Definition (Comparison table or diagram).
  - Slide 4: Deep Dive / How it works under the hood.
  - Slide 5: Real-World Case Study (Numbers and real application).
  - Slide 6: Actionable Takeaway / Code snippet or 3-step solution.
  - Slide 7: Summary Pull-Quote.
  - Slide 8: CTA end slide (fixed layout from brand assets; only the headline changes per topic).
- **Visuals**: Every slide visual is described as filled ink illustration (filled shapes with ink edges, icons inside shapes, filled pills), never outline diagrams; cards only for objects, diagrams on the canvas. Tables and charts are named by style or type (Table A to F, the 15 chart types) with real or illustrative numbers stated; `/databro-brand-motion` renders them.

---

## 2. Short-Form Video (TikTok / Instagram Reels / YouTube Shorts)

- **Canvas Aspect Ratio**: `9:16` (1080x1920px).
- **Target Duration**: 45 to 90 seconds (1,350 to 2,700 frames @ 30 FPS); **40 to 55 seconds for the Roadmap Listicle** (`references/content-formulas.md`), where the first 78.6 s run kept only 1.3% of viewers to the end. Size the script for the final reel: the creator records at about 123 to 125 words per minute including natural pauses, and the recording is sped up **1.1x** (the creator's preference since 2026-12-01, pitch kept; 1.2x only when asked), so the reel runs at about 135 words per minute: roughly 100 to 200 spoken words.
- **First 2 seconds**: frame 1 shows the payoff (the list, the number, the result), with big on-screen hook text from 0.0 s. On the first roadmap reel most viewers left at 0:02 while the opening only asked the question.
- **Comment prompt**: ask the comment question in the middle of the video (by item 2 of a list) and pin it as a comment; a question that only appears on the end card is seen by almost nobody.
- **Integration**: Hand off to the `/databro-brand-motion` skill for Remotion production on `DatabroBaseCanvas`.
- **Cover (required)**: Every video ships with a dedicated cover image, never a grabbed frame: the same Ink & Fill cover as carousels at 9:16. Plan it with the script in a `cover` object:
  - `coverType`: `scene` (Option A) or `board` (Option B), the one the last delivered post did not use.
  - `tag`: ALL CAPS category pill text.
  - `topic`: the lavender first title line; `titleLines`: 1 or 2 cream lines (about 18 characters each).
  - `subline`: cream sentence, at most 2 lines.
  - `visual`: the scene or board as filled objects with ink edges.
  - The rendered cover keeps the title and the hero's key part inside Y 380 to 1500 so the Instagram 3:4 profile grid and the 4:5 feed preview stay readable.
- **Script Structure (a story, not a list)**:
  - Hook (0 to 3 s): one line of 9 words or fewer that opens a question or surprise, with a visual pattern interrupt.
  - Setup (3 to 12 s): the everyday moment where the topic shows up.
  - Discovery (12 to 50 s): how it really works, told as cause and effect; numbers appear as things that happen.
  - Payoff (50 to 60 s): the moment that answers the hook.
  - Takeaway + CTA (last 8 to 12 s): one practical action, then save/follow.
  - Flowing spoken sentences of about 10 to 22 words; no colon-dictated lists or "pertama/kedua/ketiga" in the voiceover (on-screen numbering is fine). Full rules: `references/databro-voice-and-tone-guide.md`, section 2.
  - Every beat carries one concrete visual idea for the animation.

---

## 3. LinkedIn Article & Long-Form Newsletter

- **Aspect Ratio for Banner**: `16:9` (1920x1080px).
- **Word Count**: 800 to 1,500 words.
- **Structure**:
  - Executive Summary (TL;DR).
  - The Industry Problem / Context.
  - Deep Technical Architecture / Methodology.
  - Empirical Results / Benchmarks.
  - Practical Implementation Guide (Python snippets).
  - Databro Editorial Commentary.

---

## 4. X (Twitter) Technical Thread

- **Length**: 5 to 8 tweets.
- **Thread Anatomy**:
  - Tweet 1: High-curiosity hook statement + "Gini penjelasannya (A Thread) 🧵".
  - Tweet 2: The friction / why traditional approaches fail.
  - Tweet 3-5: Core mechanisms explained with bullet points and clean ASCII diagrams.
  - Tweet 6: Real-world benchmark or code snippet.
  - Tweet 7: One-sentence golden insight.
  - Tweet 8: Bookmark/retweet prompt and profile link.

