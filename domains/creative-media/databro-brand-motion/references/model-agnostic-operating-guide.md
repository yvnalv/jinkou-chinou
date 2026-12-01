# Operating Guide for Any Model and Any Agent

This skill runs the same way in Claude Code, Google Antigravity (Gemini), and any other agent that reads `SKILL.md` folders, with any capable model. Consistency comes from three things: a fixed read order, stage gates, and scripts that check the rules instead of judgment. Follow this guide literally; when it conflicts with a habit of your agent, this guide wins.

## 1. The contract

1. **Read before acting.** Read `SKILL.md` fully, then the references in the read order below for your task. Do not rely on memory of earlier versions.
2. **Stop at every gate.** Present the plan (script, storyboard, cover plan) and wait for the user's approval before rendering anything. Never generate images or video unasked.
3. **Copy the starters, do not invent.** Start from `assets/carousel-starter/` or `assets/reel-starter/`, and copy patterns from the approved example in it. Do not add new libraries, fonts, colors, or layouts.
4. **Run the checks; never assume them.** Every rule that a script can check is checked by a script (section 3). Report the command output, not an impression.
5. **Look at every render.** Open each rendered PNG and fix what you see. If you cannot view images, say so and ask the user to review before continuing.
6. **Real data only.** Numbers come from cited sources or runs you executed; illustrative values are labeled "ilustrasi". No real people's photos, no AI-generated images.
7. **Same folders, same files.** Deliver to the OneDrive structure with the same file set every time (`write_deliverables.py` for reels).
8. **Be honest in the report.** List what you checked, what passed, and what you did not or could not check.
9. **Ask before every capture or install.** Walkthrough recordings and live coding drive a real browser: list what will be installed and wait for a yes; ask before each recording session; record the creator's signed-in session only with their yes for that exact recording (`--confirmed`), and never type credentials (`references/walkthrough-capture-guide.md`).

## 2. Read order

| Task | Read, in this order |
|---|---|
| Carousel (4:5) | `SKILL.md` -> `references/databro-ink-fill-style.md` -> `references/databro-tables-and-charts.md` (only if a table or chart) -> `assets/carousel-starter/README.md` -> `assets/carousel-starter/src/example-vector-database.tsx` |
| Reel / Short with voiceover | `SKILL.md` -> `references/reel-production-guide.md` -> `references/databro-ink-fill-style.md` -> `references/databro-content-and-voiceover-guide.md` (sections 2 and 10) -> `assets/reel-starter/README.md` -> `assets/reel-starter/src/example-face-recognition.tsx` |
| Cover only | `SKILL.md` -> `references/databro-video-cover-spec.md` -> `references/databro-ink-fill-style.md` (sections 3 and 6) |
| Walkthrough reel (real screen capture) | the reel row above, then `references/walkthrough-capture-guide.md` |

## 3. Checks (run them, paste the result)

| Rule | Command | Pass |
|---|---|---|
| Zero em / en dashes; no banned pronouns (SKILL.md rule 6) | `python <skill-dir>/scripts/check_text.py <project>/src <delivery folder>` | `"errors": []` |
| Code compiles | `npm run typecheck` (or `node node_modules/typescript/bin/tsc --noEmit`) | exit code 0 |
| Layout | `node scripts/stills.mjs` (reel) or `npm run render` (carousel), then open every PNG | checklist in `references/reel-production-guide.md` section 6 |
| Caption sync (reels) | `<venv python> scripts/verify_sync.py out/reel.mp4` | prints PASS |
| Cover rotation | read `coverType` in the newest `content-spec.json` under `OneDrive\03. Databro\Contents\Instagram\Feed\` and `Reels\` | the other option is used |
| Delivery files | `write_deliverables.py` (reels) | prints `"dashViolations": []` |
| Capture clips (walkthrough reels) | `ffprobe -show_entries stream=width,height,pix_fmt,color_range` on each `public/capture/*.mp4` | `1200x1360`, `yuv420p`, `tv` |

## 4. When the agent lacks a capability

| Missing | Do this |
|---|---|
| Cannot view images | Render, then ask the user to review the PNGs before the next step. |
| Cannot run shell commands | Write the files, give the user the exact commands from this guide, and wait for their output. |
| No web search | Ask the user for sources, or mark the claim "perlu dicek" and leave it out of the visuals. |
| No background tasks | Run renders in the foreground with a long timeout; they take a few minutes. |
| Tools for voice sync not set up | Follow `references/reel-production-guide.md` section 2, or ask the user to; do not fake timings. |

## 5. Smaller or faster models

* Work one scene or slide at a time: write it, render its still, check it, then move on.
* Copy an existing scene from the example and change only its content; keep positions on the same grid.
* Keep each scene to one headline, one main visual, and at most two supporting cards.
* Re-read the hard rules (no dashes, kamu/kita, Ink & Fill, real data) before writing any visible text.
* If a step fails twice, stop and report the error output instead of improvising a different approach.

## 6. Handoff prompt (paste into another agent)

```text
Use the skills /databro-content-ideas and /databro-brand-motion. Read each SKILL.md fully and
follow references/model-agnostic-operating-guide.md in both skills.

Topic: <topik>
Format: <Instagram Carousel 4:5 | Instagram Reels 9:16 with my recorded voiceover>
Content type: <Konsep Dasar | Studi Kasus | Tutorial>
Brand: Databro (@databro.id), audience: Indonesian beginners and senior engineers together.

Stop for my approval after: (1) research with sources, (2) the validated content idea
(format_content_idea.py: status ok, styleWarnings []), (3) storyboard + cover plan,
(4) review stills. Only then render and deliver.
Run every check in the operating guide and paste the results in your report.
```
