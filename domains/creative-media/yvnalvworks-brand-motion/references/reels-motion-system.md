# yvnalvworks Reels Motion System (9:16)

How yvnalvworks reels look and move. Distilled from the published "The AI Engineering Workflow" reel (2026-11-12), which the owner approved as the reference style. Build every reel from `assets/reel-starter/` and this file.

## 1. The idea in one line

Every spoken story beat gets **one concrete, animated visual metaphor**, timed to the caption cue that says it. The viewer should understand the story with the sound off.

## 1b. Hook and flow

- **The hook is visible on frame 0.** The first 2 to 3 seconds show the hook itself (a big number, a broken result, the surprising thing) already on screen or snapping in within 6 frames. No slow fades, no logo intro, no title card.
- **Follow one thing through the story.** Pick a hero object (the message, the model, the camera frame) and let it travel and transform from scene to scene: the chat bubble slides into the tokenizer, becomes chips, packs into luggage, lands on a receipt. Cutting between unrelated titled panels feels like a slide deck.
- **Few headings.** A mono kicker plus big title on every scene reads as slides. Use on-screen text for the hook, key numbers, and at most a few short labels; let the voice and captions carry the sentences.
- **Motion follows speech.** Animate on the words that name things (`at(id)` of the cue that says them), and let a finished state breathe for about a second before the next change.

## 2. Layout (1080 x 1920)

| Zone | Rule |
|---|---|
| Header safe area | y 0 to 150: nothing |
| Author lockup | Top-left at x 60, y 168: 54px color avatar, `yvnalvworks` (600, 24px, white), `@yvnalvworks` (400, 19px, ivory). Hidden on the end card. |
| Content | **Centered on x = 540** with mirrored margins: content stays inside x 120 to 960. Text inside a block stays left-aligned; the block itself is centered. Never shift content off-center to dodge the action strip; mirror the margin instead. |
| Stage | y 300 to about 1380 |
| Captions | Pill centered on x 540 and y 1480, inside x 120 to 960 |
| Bottom | y 1640 to 1920: nothing |

Check centering on every review: draw a vertical line at x 540 over sampled frames.

## 3. Timing: captions drive everything

- `src/data/reel.json` (from `/yvnalvworks-content-ideas`) is the script. `npm run timeline` lays its scenes end to end and writes `src/data/captions.json` and `src/data/scenes.json`: an estimate before recording, the real voice after the sync (`references/voiceover-sync.md`).
- Every beat starts at a caption cue (`at(cueId)`), a scene (`sceneStart(n)`, `voiceStart(n)`) or a spoken word (`wordAt(n, 'seventeen')`) in `src/timing.ts`. After the voice is synced, the next render follows it with no code changes.
- Reels run as long as the story needs and stay under 3 minutes; the composition adds about 2 seconds of tail for the end card.

## 4. Story beat to visual

| Beat | Visual pattern (starter component) | Example from the reference reel |
|---|---|---|
| The moment | A product mockup the viewer recognizes: `PhoneFrame` with app tiles, a chat, a prompt box, a button press, a cursor | Pick "Model 5 NEW", type a prompt, press "Ship it", rocket launches |
| The problem | A state that visibly breaks: `LineChart` crash in red, red-bordered wrong answer, user icons crowding in, a short shake | Bot says "Refunds are free, forever!", quality drops 94% to 41% |
| The turn | Lime `Wipe`, then a structure appears: `StepRail` drawing in, a short "kicker + big line" heading | "Six steps, one loop." |
| Steps / framework | One `Panel` per step with a `StepHeading` ("STEP 03 / 06") and one illustration each: checklist ticks, a test runner (spinner then pass/fail), typing text, items flowing along a curve, scattered dots converging, `AppTile` row, live chart | Evals, prompt, retrieval, fine-tuning, guardrails/caching/monitoring |
| Progress | A `Meter` that climbs as the story improves the system | "Evals passing 3/6 to 6/6" |
| The lesson | A transformation, not a slide: nodes `morph` from rail to straight line to loop, an item travels back along the loop, a lime badge confirms | Failure rides the ring into Evals, "+1 new test" |
| Next step + CTA | `EndCard` on the last cue: large avatar, handle, lime "Follow for more", domain | |
| Proof on a real page | A walkthrough capture (`BrowserPanel` in A, `FlowWindow` in B) zooming to the proof, with a lime `MarkBox` and a pill on the spoken word (`references/walkthrough-capture-guide.md`) | Star count, lesson heading, tokenizer example on the course repo |
| A path or list (Roadmap Listicle) | Frame 0 shows the whole path (`PathList`), then one step per scene with `HStepRail` (A) or `StepProgress` (B), the best step last with `payoffHit` | "Learn generative AI in 5 steps" (`src/example-walkthrough.tsx`) |

## 5. Motion rules

- Springs for things that appear (`pop`, damping 12 to 16); eased 10 to 16 frame fades and slides for panels (`Panel`: slide 70px in from the right, 40px out to the left).
- Stagger groups by 3 to 6 frames. Never animate more than two things at once on a single beat.
- One hard transition style: the lime `Wipe`, used once at the turn (act change). Everything else crossfades (A: `Panel` slide; B: `ZoomScene` zoom-through, through `SceneFrame` in `src/variant.tsx`).
- Sound: the yvnalvworks SFX set in `src/sfx.tsx` (pop for tiles and pills, whoosh per scene change, ding on a highlight, click and typing from captures, riser plus impact on the payoff word). Always under the voice, never background music.
- Hold each finished state for at least 1 second before the next beat replaces it.

## 6. Color and meaning

| Color | Meaning in motion |
|---|---|
| Electric Lime `#C1FF72` | Good, active, done, the one highlighted phrase |
| Danger `#EF4444` | Failure, wrong answer, crash, problem factors |
| Ivory `#F0ECE2` / White | Neutral content and text |
| Muted `#71717A` | Pending, inactive, labels |

Every chart, score, or number that is not real data carries the mono tag `illustrative`.

## 7. Icons and app tiles

- Lucide only (`lucide-react` 0.460.0), stroke width 2, no fills.
- "App icons" are `AppTile`s: a rounded card tile with a Lucide glyph and a label. **Never** use OpenAI, Anthropic, Google, or other third-party logos.

## 8. Captions

Sentence case, breath-group phrases of 3 to 9 words (max 48 characters, wrapping to at most two lines), Poppins 600 46px white on a dark pill (`rgba(18,18,18,0.78)`, 1px `#27272a` border), centered at y 1480, popping in per cue.

## 9. Deliverables and QA

1. Project lives in `C:\yvnalv\yvnalvworks\remotion-demos\<reel-name>\` (not OneDrive).
2. `npm run typecheck`, then render the captioned reel: `npm run render` (version A) and, for a walkthrough A/B test or when B fits the content, `npm run render:b`. Yovan only needs the captioned renders; `npm run render:clean` only when asked.
3. **Render the cover.** Every reel ships with `reel-cover.png` (9:16, same lockup and headline as the feed cover): `python <skill-dir>/scripts/render_carousel.py <reel-folder>/cover-spec.json --out <reel-folder>`. See `references/cover-slide-spec.md`, section 6.
4. `node scripts/review.mjs A [B]` renders two stills per scene (and `--frames` for mark moments). Open them and check: grain background, centering on x 540, nothing in the right strip or header, captions readable, no overlaps, highlights on target.
5. When the voiceover is recorded, sync it with `references/voiceover-sync.md`, re-render, and run `verify_sync.py` (PASS).
6. `python scripts/write_deliverables.py --dest <reel folder> --slug <topic> [--extra-video <topic>-b-flow=out/reel-b.mp4]` copies the captioned MP4s, aligned captions and final voice next to the cover, script, guide and `reel.json`.
