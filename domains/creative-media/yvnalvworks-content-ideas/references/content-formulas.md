# Proven Content Formulas

These formulas come from real posts, with the numbers behind them. When a topic fits one, declare it in `reel.json` (`"formula": "<key>"`). `scripts/build_reel_package.py` then checks the script against the formula's targets, and `formulaWarnings` must be `[]` before handover.

Treat every target as a tested hypothesis. Each formula records the post it came from, what worked, and what the data said to fix. **The evidence below was measured on Databro, the sister channel: Indonesian-speaking, ages 18 to 34.** On yvnalvworks the targets are a starting point until a yvnalvworks post confirms or overturns them. Update this file when one does (section 1.7).

## 1. Roadmap Listicle (`roadmap-listicle`)

A career or skill goal answered with 3 to 5 free resources, **ordered as a learning path**. Each resource is shown for real in a screen capture walkthrough, with one proof viewers can check.

Use it when the topic is "the N things that get you to X": repos, courses, papers, tools, or the steps of one big course. Don't use it for a single concept explainer. Those stay on the five story beats in the voice guide.

### 1.1 Evidence (Databro, 2026-11-30)

The first post was *"Mau Jadi AI Engineer di 2027? 5 GitHub Repo"* (version A: brand frame around a real GitHub capture), posted to TikTok and Instagram. Both platforms performed far above the channel's usual reel.

| TikTok, first ~7 h | Value | Reading |
|---|---|---|
| Views | 580, 97.6% For You | Pushed to non-followers |
| Likes | 60 (10.3% of views) | Strong |
| Saves | 36 (6.2%), 60% of likes | The formula's signature: people keep it as a reference |
| Shares | 6 (1.0%) | Good |
| Comments | 2 (0.3%) | Weak: the question only appeared on the end card |
| Average watch time | 6.1 s of 78.6 s | Weak |
| Watched to the end | 1.3% | Weak |
| Retention | most viewers left at 0:02 | Frame 1 didn't show the payoff |

**What earned the saves:**
- an **ordered** path (a plan, not a pile)
- a cited reason to care
- one proof per item, shown on the real site
- the best item last
- a time-boxed plan at the end

**What lost viewers:**
- an opening that only asked the question
- a 13 s setup
- 78.6 s total length

The follow-up (*"Belajar Generative AI dari Nol? 21 pelajaran gratis dari Microsoft"*, 48 s) applied all three fixes.

### 1.2 Structure

| Beat (`scene.beat`) | Length (final reel, voice at 1.1x) | Content |
|---|---|---|
| `hook` | 2 to 3 s | The goal plus a year, or a surprising count ("Twenty-one free lessons from Microsoft"). The first sentence is 8 words or fewer. **Frame 1 already shows the payoff**: the whole list (names and stars) or the count, plus big hook text from 0.0 s. Never an empty title card or an empty page. |
| `setup` | 4.5 s or less | One cited fact (source named on screen) plus one shared pain, in one sentence. |
| `discovery` x 3 or 4 | 6 to 7 s each | One item is one step of the path (use it, understand it, add your data, make it act). Name the item, then give one proof viewers can check on screen (stars, lesson count, "runs on a normal laptop", a certificate). **Ask the comment question by item 2** ("Have you tried this one?"). |
| `payoff` | 6 to 8 s | The strongest item last ("this last one's the best part"), with the riser and impact sound effects in the reel. |
| `cta` | about 5 s | The time-boxed plan in one sentence (one resource a week, one small project each), then save, then a reason to follow (the next list in the series). |

Target total: **40 to 55 s**. Yovan records at about 140 words per minute and the voice is sped up 1.1x, so the reel runs at about 155 words per minute: roughly **100 to 135 spoken words**. The check times every caption cue (at least 1 s each, plus a short pause at each sentence end), so many tiny cues cost time too.

### 1.3 Visual and production (handed to `/yvnalvworks-brand-motion`)

* **Real screen capture walkthrough.** The search is typed live and the result opens. The camera zooms to the proof, and a lime highlight box and a callout land on the spoken word. Details are in that skill's `references/walkthrough-capture-guide.md`.
* **Version A (panel frame).** The capture sits inside a yvnalvworks Panel with a monoline browser bar, a StepRail, and Lucide pills. It's the proven layout, so it's the default for lists and roadmaps.
* **Version B (full flow).** A full-screen capture with yvnalvworks overlays. Pick it when the walk itself is the story (a live demo, a flow across several pages), or render both from one voiceover as an A/B test.
* **The step rail stays on screen**, so viewers always know where they are in the path.
* **Cover:** the goal as a short line plus the payoff, for example `Ready for [[AI Engineering]] in 2027?` with the subline "Start with these 5 free repos." Rules are in `references/cover-headline-patterns.md`.

### 1.4 `reel.json` fields for this formula

```json
{
  "formula": "roadmap-listicle",
  "commentPrompt": "Which one are you starting with? Drop the number in the comments.",
  "video": { "variant": "A" },
  "scenes": [
    {
      "name": "Hook",
      "beat": "hook",
      "spoken": "...",
      "visual": "Frame 1 shows the full path of five lessons with their numbers ...",
      "capture": ""
    },
    {
      "name": "Step 1",
      "beat": "discovery",
      "spoken": "...",
      "visual": "...",
      "capture": "Open the repo README, scroll to the lesson table, click lesson 01, mark the tokenizer image"
    }
  ]
}
```

* `commentPrompt` is the early question and the pinned comment.
* The hook's `visual` must describe frame 1 showing the payoff.
* `capture` tells `/yvnalvworks-brand-motion` what to record for that scene. Leave it empty for scenes that are pure animation.
* `video.variant` is `A`, `B` or `both`.

### 1.5 Worked example (passes the checks)

This example uses the same course the Databro reel used, rewritten in yvnalvworks English. It's 128 words, about 53 s at 1.1x, and it's the shipped `assets/reel.roadmap.starter.json`.

| Beat | Voiceover |
|---|---|
| hook | Want to learn generative AI for free? Follow these five steps. |
| setup | Microsoft's free course has twenty-one lessons, but order matters. |
| discovery | Start with lesson one, so you get how an LLM works, which is basically guessing the next token. |
| discovery | Then lessons four and five give you seven prompting tricks. Which one do you use the most? |
| discovery | After that you build your first real app in lessons six and seven, from a recipe generator to a chatbot. |
| discovery | Next, hook the model up to your own docs with RAG, that's lessons eight and fifteen. |
| payoff | And the last step is the fun one, because in lessons eleven and seventeen your AI learns to act like an agent. |
| cta | One step a week is plenty, so save this and follow for the next roadmap. |

### 1.6 Checks (`formulaWarnings`)

`build_reel_package.py` warns when:
* the final reel is outside 40 to 55 s;
* the setup runs over 4.5 s;
* no question appears before the CTA scene within the first four scenes after the hook;
* the hook's `visual` doesn't say frame 1 (or "first frame") shows the payoff, or calls it empty;
* `commentPrompt` is missing;
* a scene has no `beat` (`hook`, `setup`, `discovery`, `payoff`, `takeaway`, `cta`).

### 1.7 Next tests on yvnalvworks

* Does the formula carry over to an English-speaking, engineer-leaning audience? Record views, saves, the drop-off second and completion for the first yvnalvworks roadmap reel, and add a section 1.8 with the numbers.
* Version B against version A on the same kind of topic.
* Payoff-first frame 1 (the full list) against a surprising count in frame 1.
