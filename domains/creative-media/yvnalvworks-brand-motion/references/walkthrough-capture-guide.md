# Walkthrough Capture Guide (real screen capture inside yvnalvworks reels)

How to record a real website walkthrough in a visible browser and cut it into a yvnalvworks reel:
- a search is typed live and a repo or docs page opens;
- the camera zooms to the proof;
- lime highlights and Lucide pills land on the spoken words.

The kit is the one proven on Databro (2026-11-30: 10.3% likes and 6.2% saves of views in the first 7 hours, far above that channel's usual reel). It's restyled in the yvnalvworks identity: grain background, Poppins, Lucide 2px icons, a Warm Ivory cursor, and lime as the only accent.

**Contents:** 1. When to use · 2. Consent and sessions · 3. Setup · 4. Recording geometry · 5. Writing scenes · 6. Recording · 7. Editing to the voice · 8. Versions A and B · 9. Sound · 10. Roadmap Listicle · 11. Checks and pitfalls

---

## 1. When to use

Use a capture when seeing the real site proves the claim:
- a list of resources or tools (stars, lesson counts, "runs on a laptop");
- a product feature, an API docs page, a model card;
- how to find something online.

Keep animated scenes (AppTile, LineChart, StepRail, morph) for concepts, the hook when the payoff is a list, and the takeaway. Never capture anything that would show private data.

## 2. Consent and sessions (hard rules)

* **Ask before installing.** Show what will be installed (package, folder, size, why) and wait for Yovan's yes. Playwright goes into the project's `capture/` folder only.
* **Ask before every recording session.** Say which sites, what will be typed and clicked, and whether the session is signed out or granted. Run it **headed** (visible) so Yovan can watch. Headless only for probes and dry runs.
* **Signed out is the default.** A fresh browser shows no avatar, username, notifications or private data. GitHub repository search works signed out; code search does not.
* **Granted session (Yovan's account), only with a yes for that recording:**
  1. Keep a dedicated profile folder per site outside OneDrive and git, for example `C:\yvnalv\yvnalvworks\remotion-demos\.capture-profiles\<site>`.
  2. `node record.mjs --login --profile <dir> --url <login page>` opens the profile and records nothing. **Yovan signs in by hand.** The agent never types or reads passwords, tokens or 2FA codes.
  3. `node record.mjs <scene ids> --profile <dir> --confirmed`. Without `--confirmed` the recorder refuses (exit 2). Pass it only after Yovan's yes for this exact recording.
  4. Never click account actions (star, fork, follow, post, buy, delete, settings) unless Yovan asked for that exact action in this session.
  5. Before editing, look at every frame where account details could show (avatar, username, email, notifications, private repos, tokens). Crop them out with the camera or cover them, and tell Yovan what was visible.
* **Real people.** GitHub shows small avatars of repo owners. Leave public avatars as they are unless Yovan asks to blur them, and never make a person the subject of a capture.

## 3. Setup

```text
cd <project>/capture
npm install                          # playwright 1.65.1, pinned in capture/package.json
npx playwright install chromium      # only if no cached Chromium matches (about 170 MB); ask first
```

Check the cached builds first, in `%LOCALAPPDATA%\ms-playwright\chromium-<rev>`. The revision a Playwright version needs is in `node_modules/playwright-core/browsers.json`.

## 4. Recording geometry

| Setting | Value | Why |
|---|---|---|
| Viewport | 600 x 680 CSS px | Sites switch to their narrow layout (big text, no sidebars), which fits the 836 px wide capture area of both frames |
| Device pixels | 2x, with `--force-device-scale-factor=2` | In headed mode the emulated device scale alone gives 1x frames; with the flag frames are 1200 x 1360 |
| Color scheme | dark | Matches the charcoal grain (GitHub honors it signed out) |
| Capture | Chrome screencast (JPEG 92) with each frame's timestamp | Sharp text. `assemble.mjs` makes a 30 fps CFR clip from the real timestamps |
| Cursor | Warm Ivory arrow with a charcoal edge, lime click ripple, injected into every page | The OS pointer isn't in a screencast, and Yovan sees the same cursor live |
| Scrollbars | hidden, CSS smooth scrolling forced off | Sites like GitHub set `scroll-behavior: smooth`, which makes scripted scrolls drift |

## 5. Writing scenes (`capture/scenes.mjs`)

**Probe first, headless.** Write a 20-line script that loads the page at 600 x 680 and prints the tag, text and `getBoundingClientRect().top + scrollY` of matching elements. It tells you stable locators and where each anchor sits.

Then write one async function per scene with the `Director` (`capture/director.mjs`):

| Call | Does | Logs |
|---|---|---|
| `goto(url)` | navigate, wait for network idle | `nav` |
| `click(locator, {name})` | eased cursor move, short settle, click | `move`, `click` (x, y, rect) |
| `type(locator, text)` | types with human timing (70 to 140 ms per key) | `type` (t, t1, rect) |
| `press(key)` | key press | `key` |
| `moveTo(x, y)` / `moveToEl(locator, ms, dx, dy)` | eased cursor glide | `move` |
| `scrollToEl(locator, {offset, ms, name})` / `scrollTo(y, ms)` | eased scroll in instant steps | `scroll` (t, t1) |
| `selectText(locator, phrase)` | drag-selects a phrase like a person | `select` (rect) |
| `mark(name, locator)` | records a region the voiceover will talk about | `mark` (rect) |
| `hold(ms)` | pacing for the edit (not a test wait) | |

**Recipe per item:**
1. `searchFor(query)` on the site's search page.
2. Open the result.
3. `scrollMark(element, name)` for each proof.
4. Optionally `selectText` for a quoted sentence.
5. Optionally a click that reveals something.

Record more than the voice needs (25 to 40 s per item); the edit cuts it down.

**Locators:**
- Prefer role, placeholder and visible text.
- Wrapped links: click the middle of the first line (`getClientRects()[0]`).
- Match links by `href` when their text wraps or has parentheses.

The bundled `scenes.mjs` is a tested example (`cap-readme`, `cap-l01`).

## 6. Recording

1. Dry run: `node record.mjs <ids> --headless`. Check the logged mark positions in `events.json`: each `rect.y` should match the scroll offset you asked for.
2. Ask Yovan, then record headed: `node record.mjs <ids>`. Each scene writes `clips/<id>/<id>.mp4` (1200 x 1360, 30 fps, TV-range `yuv420p`) and `events.json`.
3. Extract a few frames at the logged mark times and look at them: cursor on target, selection right, text sharp.
4. Copy each clip to `public/capture/<id>.mp4` and each `events.json` to `src/data/capture/<id>.json`.

## 7. Editing to the voice (`src/capture/`)

`CaptureView` plays segments of a clip and moves a camera from the event log:

| Event | Camera |
|---|---|
| click | zooms to the click point (1.75x), starting 0.45 s before it |
| type | zooms to the input (1.7x) |
| mark / select | zooms to the region, as far as 1.6 / 1.7x, but never so far that the region stops fitting |
| scroll, nav, results | eases back out to the full width |

### Cutting a scene into segments

- **Simplest:** `fit(frames, t0, t1)` stretches clip seconds `[t0, t1)` over the whole scene.
- **Finer:** `seg(f0, f1, t0, t1)` plays clip seconds `[t0, t1)` across scene-local frames `[f0, f1)`. Use it to skip page loads, keep speeds about 1.0 to 2.2x (typing up to about 2x), or reorder.

Choose `t0`/`t1` so each mark lands near its spoken word. Scene timing comes from `src/data/scenes.json`:
- `sceneStart(n)` and `sceneEnd(n)` give the scene's frames;
- `wordAt(n, 'seventeen')` gives the frame of a spoken word;
- `frameAtClipTime(t, segments)` maps any capture event to its frame, for pills and SFX.

### Overlays

Overlays are positioned with `cam.project()`, so they stay glued to the page while the camera moves.

- **`MarkBox`:** a lime box that draws on at the mark. Give it `markWindow(data, name)`: the box leaves when the page next moves (scroll, nav, click, the next mark). A box left up through a scroll drifts onto the wrong element.
- **`CamPill`:** a version B callout that follows the camera.
- **`ProofPill` in a `PillRow`:** version A pills under the panel. They pair with `capture.marks` in order.

## 8. Versions A and B

Both versions use the same voice, captions, cover and end card. `src/variant.tsx` passes the variant to scenes (`useVariant()`, `SceneFrame`) and to `sfx(variant)`. `Root.tsx` registers `YvnalvworksReel` (A) and `YvnalvworksReelB` (B). The example `src/example-walkthrough.tsx` renders both from one config.

| | A: panel frame (default for lists and roadmaps) | B: full flow (live demos, flows across pages) |
|---|---|---|
| Stage | `HStepRail` at y 300; kicker and Poppins Bold title with one lime phrase at y 360; `BrowserPanel` (card, monoline browser bar with lock and URL, capture 836 x 718) at y 500, 840 x 780; `PillRow` at y 1300 | Slim `StepProgress` at y 268; `FlowWindow` 840 x 1080 at y 300 (brighter border, soft lime ring) |
| Callouts | `ProofPill`s pop in the row under the panel on each mark | `CamPill`s pop on the page under the marked region and follow the camera |
| Illustrated steps | `AppTile` (250 px, lime) with pills | Same, with the title above |
| Scene change | `Panel` slide (70 px in from the right, 40 px out to the left) | `ZoomScene` zoom-through (in from 0.9x, out to 1.22x with blur) plus a swish |

Both keep content inside x 120 to 960 (clear of the right action strip) and the lockup at y 168. Captions stay at Y 1480.

Version A is the proven layout (from the Databro test). Version B is an open test on both channels, so render both from one voiceover when the content type doesn't decide it.

## 9. Sound (`src/sfx.tsx`, files in `public/sfx/`)

| Moment | SFX (default volume) |
|---|---|
| Typing | `typing` (0.30) for the typed span (looped, trimmed to the span) |
| Click | `click` (0.45) |
| Mark lands | `ding` (0.22), with the pill's `pop` (0.28) 4 frames later |
| Scene change | `whoosh` (0.18). B adds `swish` (0.14) |
| Payoff word | `payoffHit(frame)`: `riser` (0.28) ending on the word, `impact` (0.40) on it |

The set is generated by `scripts/make_sfx.py` (numpy, fixed seed) and is yvnalvworks' own: a soft, clean desk palette, separate from other brands' kits. Keep all SFX under the -14 LUFS voice, with no background music. The example's `sfx()` derives clicks, typing and dings from the capture event log automatically.

## 10. Roadmap Listicle (the proven reel shape)

The full formula, its evidence and the checks are in `/yvnalvworks-content-ideas`, `references/content-formulas.md`.

| Beat | Final length (voice at 1.1x) | Screen |
|---|---|---|
| Hook | 2 to 3 s | Frame 0 already shows the payoff (the whole path, `PathList` in the example) with big hook text; never an empty title card or page |
| Setup | 4.5 s or less | One cited fact (capture of the star count or lesson count) and one shared pain |
| Items (3 or 4) | 6 to 7 s each | Capture: zoom to one proof per item; the comment question by item 2 |
| Payoff | 6 to 8 s | Strongest item last, `payoffHit` on the word |
| Takeaway + CTA | about 5 s | Recap (all steps checked), then the `EndCard` on the last cue |

Total: 40 to 55 s.

## 11. Checks and pitfalls

- [ ] Every clip is 1200 x 1360, `yuv420p`, color range `tv` (`ffprobe`). Full-range `yuvj420p` clips crash Remotion's decoder ("Output changed"); `assemble.mjs` converts.
- [ ] Each mark was checked on an extracted frame.
- [ ] `node scripts/review.mjs A B --frames <mark frames>`: open the stills at every mark moment and mid-zoom. Boxes on target, pills not covering the proof, nothing in the right strip, captions readable.
- [ ] Nothing from a signed-in account is visible, or it was cropped and Yovan was told.
- [ ] Render with `npm run render:lowmem` / `render:b:lowmem` (`--concurrency=1`, a 128 MB OffthreadVideo cache) when free RAM is about 3 GB. Chrome otherwise fails with "ERR_INSUFFICIENT_RESOURCES".
- [ ] `verify_sync.py` PASS on each rendered variant.
