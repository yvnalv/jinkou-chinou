# Operating Guide for Any Model and Any Agent

This skill runs the same way in Claude Code, Google Antigravity (Gemini), and any other agent that reads `SKILL.md` folders, with any capable model. Consistency comes from a fixed read order, stage gates, and scripts that check the rules. Follow this guide literally; when it conflicts with a habit of your agent, this guide wins.

## 1. The contract

1. **Read before acting.** Read `SKILL.md` fully, then `references/databro-voice-and-tone-guide.md` before writing any copy, and `references/platform-format-specs.md` for the chosen format.
2. **Stop at every gate.** Ask the intake questions (Step 0) unless the user already answered them; present the research summary, then the drafted idea, and wait for approval before handing off to design. Never generate images or video.
3. **Fill the starter, do not invent fields.** Build the idea from `assets/content-idea.starter.json` with the same keys.
4. **Validate with the script, never by eye.** Run `scripts/format_content_idea.py` and rewrite until `status` is `ok`, `styleWarnings` is `[]`, and (when the idea declares a `formula`) `formulaWarnings` is `[]`. Paste the result.
5. **Facts need sources.** Every number, benchmark, and news item has a primary source URL in `evidenceSources`; your own experiments are described exactly (data, split, library version) and labeled as Databro's test; illustrations are labeled "ilustrasi".
6. **Cover rotation by script.** Set `cover.coverType` to the `next` value from `scripts/next_cover_type.py`.
7. **Be honest in the report.** List the sources used, the checks that ran, and anything you could not verify.

## 2. Steps and commands

| Step | Command or action | Pass |
|---|---|---|
| Intake | Ask topic, format, destination (Step 0) | user answered |
| Research | Search primary sources; record exact numbers and URLs | every claim has a URL or "Evergreen fundamentals" |
| Cover option | `python <skill-dir>/scripts/next_cover_type.py "<OneDrive>/03. Databro/Contents/Instagram"` | use its `next` |
| Draft | Copy `assets/content-idea.starter.json` to `outputs/content-idea-YYYY-MM-DD-<slug>.json` and fill every field | all 8 parts present |
| Validate | `python <skill-dir>/scripts/format_content_idea.py --input <json> --output <md> --json` | `status: ok`, `styleWarnings: []`, `formulaWarnings: []`; for video `script_seconds` 45 to 90 (40 to 55 for `roadmap-listicle`) |
| Review | Show the user the hook, the story beats or slides, the cover plan | user approves |
| Planner (optional) | `python <skill-dir>/scripts/sync_notion_planner.py --input <json> --dry-run` | schema printed |
| Handoff | Ask before design; design runs in `/databro-brand-motion` | user says go |

## 3. When the agent lacks a capability

| Missing | Do this |
|---|---|
| No web search | Ask the user for sources or links; never fill a number from memory. Mark open claims "perlu dicek" and keep them out of the draft. |
| Cannot run Python | Write the JSON, give the user the validation command, and wait for its output before calling the idea done. |
| No Notion access | Save the Markdown file only and say the planner sync is pending. |

## 4. Smaller or faster models

* Draft one part of the arc at a time, then re-read it against the voice guide's AI-ish pattern list.
* Keep spoken sentences 10 to 22 words, joined with *karena, jadi, makanya, ternyata, padahal*; no colon reveals, no *pertama/kedua/ketiga* in voiceover.
* If the formatter keeps reporting a warning, rewrite the flagged sentence instead of adding words around it.
* If a step fails twice, stop and report the error output.

## 5. Handoff prompt (paste into another agent)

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
Run every check in the operating guides and paste the results in your report.
```
