# Proven Content Formulas

Formulas that real Databro posts proved, with the numbers behind them. Use one when the topic fits, declare it in the idea JSON (`"formula": "<key>"`), and `scripts/format_content_idea.py` checks the script against the formula's targets (`formulaWarnings` must be `[]` before handover).

Treat the targets as tested hypotheses: each formula records the post it came from, what worked, and what the data said to fix. Update this file when a new post confirms or overturns a rule.

## 1. Roadmap Listicle (`roadmap-listicle`)

A career or skill goal answered with 3 to 5 free resources **ordered as a learning path**, each shown for real (screen capture walkthrough) with one checkable proof.

### 1.1 Evidence

First post: *"Mau Jadi AI Engineer di 2027? Ini Dia 5 GitHub Repo yang Bisa Ngebantu Kamu!"*, posted 2026-11-30 12:10 WIB, version A (Databro frame around the real GitHub capture), TikTok and Instagram. The creator reported both platforms performing far above the usual reel.

| TikTok, first ~7 h | Value | Reading |
|---|---|---|
| Views | 580, 97.6% For You | Distributed to non-followers |
| Likes | 60 (10.3% of views) | Strong |
| Saves | 36 (6.2%), 60% of likes | The formula's signature: people keep it as a reference |
| Shares | 6 (1.0%) | Good |
| Comments | 2 (0.3%) | Weak: the question only appeared on the end card |
| Average watch time | 6.1 s of 78.6 s | Weak |
| Watched to the end | 1.3% | Weak |
| Retention | most viewers left at 0:02 | The first frame did not show the payoff |
| Audience | Indonesia 98.7%, 18 to 34 years 91%, 75% male | On target |

What earned the saves: an **ordered** path (a plan, not a pile), a cited reason to care, one proof per item shown on the real site, the best item last, and a time-boxed plan at the end. What lost viewers: an opening that only asked the question, a 13 s setup, and 78.6 s total length.

### 1.2 Structure

| Beat | Length (final reel, 1.1x voice) | Content |
|---|---|---|
| hook | 2 to 3 s | Goal + year, or a shocking count ("69 ribu repo AI di GitHub"). First sentence 9 words or fewer. **Frame 1 already shows the payoff**: the whole list (names + stars) or the count, plus big on-screen hook text from 0.0 s. Never an empty title card or an empty page. |
| setup | at most 4.5 s | One cited fact (source named on screen) + one shared pain. One sentence. |
| discovery x 3 or 4 | 6 to 7 s each | One item = one step of the path (Pakai -> Pahami -> RAG -> Agent -> ...). Name it, then one proof that viewers can check on screen (stars, lesson count, "runs on a normal laptop", certificate). Ask the **comment question by item 2** ("kamu udah pernah coba yang ini?"). |
| payoff | 6 to 8 s | The strongest item last ("yang terakhir ini juaranya"), with the riser + impact SFX in the reel. |
| takeaway + cta | about 5 s | The time-boxed plan in one sentence (one resource per month, one small project each) + save + a reason to follow (the next list in the series). |

Target total: **40 to 55 s**. At 1.1x the creator speaks about 135 words per minute, so that is roughly **90 to 125 words**.

### 1.3 Visual and production (handed to `/databro-brand-motion`)

* Real screen capture walkthrough: search typed live, the result opened, the camera zooms to the proof, a lime box and a callout land on the spoken word. Version A (Databro frame + rail + pills) is the proven one; version B (full-screen capture with overlays) is an A/B option.
* The rail of steps stays on screen so viewers always know where they are in the path.
* Cover: the goal as a short question ("Siap jadi AI Engineer di 2027?") + subline ("Mulai dari 5 repo GitHub ini."), hero showing the list itself.

### 1.4 Idea JSON fields for this formula

```json
{
  "formula": "roadmap-listicle",
  "commentPrompt": "Kamu mau mulai dari repo nomor berapa? Tulis angkanya di komentar ya bro!",
  "script": [
    {"beat": "hook", "voiceover": "...", "visual": "Frame 1 shows the full list of five repos with stars ..."}
  ]
}
```

`commentPrompt` is the early question and the pinned comment. `visual` of the hook must describe frame 1 showing the payoff.

### 1.5 Worked example (passes the checks)

The same topic re-cut to the formula (about 110 words, about 49 s at 1.1x):

| Beat | Voiceover |
|---|---|
| hook | Mau jadi AI Engineer di 2027? Simpan lima repo GitHub gratis ini. |
| setup | Menurut LinkedIn, ini pekerjaan paling cepat tumbuh, jadi kita urutkan. |
| discovery | Mulai dari Generative AI for Beginners buatan Microsoft, 21 pelajaran gratis yang ada bahasa Indonesianya. |
| discovery | Lanjut bongkar cara kerjanya di LLMs from Scratch, bikin model mirip GPT di laptop biasa. Kamu udah pernah coba yang ini? |
| discovery | Terus latih RAG lewat RAG Techniques, ada lebih dari 42 notebook yang siap jalan. |
| discovery | Ajari AI kamu bertindak lewat Agents Course dari Hugging Face, gratis dan ada sertifikatnya. |
| payoff | Yang terakhir juaranya, Awesome LLM Apps, lebih dari 100 aplikasi AI yang bisa kamu ubah jadi portofolio. |
| cta | Cukup satu repo per bulan, save video ini, dan follow buat list berikutnya! |

### 1.6 Checks (`formulaWarnings`)

`format_content_idea.py` warns when the final reel is outside 40 to 55 s, the setup is over 4.5 s, no question appears before the CTA, the hook visual does not describe frame 1 showing the payoff, or `commentPrompt` is missing.

### 1.7 Next tests

* Version B (full-flow capture) against version A on the same kind of topic.
* Payoff-first frame 1 (full list) against shock-count frame 1 ("69 ribu repo").
* Series follow-up ("Part 2: 5 repo buat Data Analyst") and whether follows rise.
