# Walkthrough Capture Guide (real screen capture inside Databro reels)

How to record a real website walkthrough in a visible browser (typing a search, opening a page, zooming to the proof) and cut it into a Databro reel with auto-zoom, lime highlights and callouts that land on the spoken words. Proven on "Mau Jadi AI Engineer di 2027? Ini Dia 5 GitHub Repo yang Bisa Ngebantu Kamu!" (2026-11-30): version A got 10.3% likes and 6.2% saves of views on TikTok in its first 7 hours, far above the creator's usual reel on TikTok and Instagram.

**Contents:** 1. When to use · 2. Consent and sessions · 3. Setup · 4. Recording geometry · 5. Writing scenes · 6. Recording · 7. Editing to the voice · 8. Layouts A and B · 9. Sound · 10. Roadmap listicle structure · 11. Checks and pitfalls

---

## 1. When to use

Use a capture when seeing the real site proves the claim: a list of resources or tools (stars, lesson counts, "runs on a laptop"), a product feature, how to find or use something online. Keep illustrated scenes for concepts, the hook (when the payoff is a list) and the takeaway. Do not use captures for anything that would show private data.

## 2. Consent and sessions (hard rules)

* **Ask before installing.** Show what will be installed (package, folder, size, why) and wait for the creator's yes. Playwright goes into the project's `capture/` folder only, never into a shared `node_modules`.
* **Ask before every recording session.** Say which sites, what will be typed and clicked, and whether the session is signed out or granted. Run it **headed** (visible) so the creator can watch; headless only for probes and dry runs.
* **Signed out is the default.** A fresh browser shows no avatar, username, notifications or private data, and public pages need no login (GitHub repository search works signed out; code search does not).
* **Granted session (the creator's account), only with a yes for that recording:**
  1. Keep a dedicated profile folder per site outside OneDrive and git, for example `jinkou-chinou/outputs/.capture-profiles/<site>`.
  2. `node record.mjs --login --profile <dir> --url <login page>` opens the profile and records nothing; **the creator signs in by hand**. The agent never types or reads passwords, tokens, or 2FA codes.
  3. `node record.mjs <scene ids> --profile <dir> --confirmed`. Without `--confirmed` the recorder refuses (exit 2); pass it only after the creator's yes for this exact recording.
  4. Never click account actions (star, fork, follow, post, buy, delete, settings) unless the creator asked for that exact action in this session.
  5. Before editing, look at every frame where account details could show (avatar, username, email, notifications, private repos, tokens) and crop them out with the camera or cover them; tell the creator what was visible.
* Real people: GitHub shows small avatars of repo owners. Leave public avatars as they are unless the creator asks to blur them; never make a person the subject of a capture.

## 3. Setup

```text
cd <project>/capture
npm install                          # playwright, pinned in capture/package.json
npx playwright install chromium      # only if no cached Chromium matches the pinned revision (about 170 MB); ask first
```

Check the cached builds first: `%LOCALAPPDATA%\ms-playwright\chromium-<rev>` (Windows). The revision a Playwright version needs is in `node_modules/playwright-core/browsers.json`.

## 4. Recording geometry

| Setting | Value | Why |
|---|---|---|
| Viewport | 600 x 680 CSS px | Sites switch to their narrow layout: big text, no sidebars; the frame fits both layouts (A frame 844x768, B stage 890x1008) |
| Device pixels | 2x, with `--force-device-scale-factor=2` | In headed mode the emulated device scale alone gives 1x screencast frames; with the flag frames are 1200 x 1360 |
| Color scheme | dark | Matches the `#121212` canvas (GitHub honors it signed out) |
| Capture | Chrome screencast (JPEG 92) with each frame's timestamp | Sharp text; `assemble.mjs` turns frames into a 30 fps CFR clip using real timestamps |
| Cursor | Databro cursor (cream arrow, ink edge) and a lime click ripple, injected into every page | The OS pointer is not in a screencast; the creator sees the same cursor live |
| Scrollbars | hidden, CSS smooth scrolling forced off | Sites like GitHub set `scroll-behavior: smooth`, which makes scripted scrolls drift so element positions are measured mid-scroll |

## 5. Writing scenes (`capture/scenes.mjs`)

Probe first, headless, to learn stable locators and where each anchor sits (a 20-line script that loads the page at 600 x 680 and prints the tag, text and `getBoundingClientRect().top + scrollY` of matching elements). Then write one async function per scene with the `Director` (`capture/director.mjs`):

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

Recipe per item: `searchFor(query)` on the site's search page -> `openRepo(name)` -> `showStars()` -> `scrollMark(element, name)` for each proof -> optional `selectText` for a quoted sentence -> optional click that reveals something (GitHub's green Code button shows the clone URL). Record more than the voice needs (25 to 40 s per item); the edit cuts it down. Locators: prefer role, placeholder and visible text; GitHub's star count is a `span` "109.3k stars", not a link.

## 6. Recording

1. Dry run: `node record.mjs <ids> --headless`, then check the logged mark positions (`events.json`, each `rect.y` should match the scroll offset you asked for).
2. Ask the creator, then record headed: `node record.mjs <ids>`. Each scene writes `clips/<id>/<id>.mp4` (1200 x 1360, 30 fps, TV-range `yuv420p`) and `events.json`.
3. Extract a few frames with ffmpeg at the logged times (the zoom target moments) and look at them: cursor on target, highlight selection correct, text sharp.
4. Copy each clip to `public/capture/<id>.mp4` and each `events.json` to `src/data/capture/<id>.json`.

## 7. Editing to the voice (`src/capture/CaptureView.tsx`)

`CaptureView` plays segments of a clip and moves a camera from the event log, Screen Studio style:

| Event | Camera |
|---|---|
| click | zooms to the click point (1.75x), starting 0.45 s before it |
| type | zooms to the input (1.7x, focus a little right of its left edge so the icon stays visible) |
| mark / select | zooms to the region, as far as 1.6 / 1.7x but never so far that the region stops fitting |
| scroll, nav, results | eases back out to the full width |

Cut each scene into segments with `seg(f0, f1, t0, t1)`: scene-local frames `[f0, f1)` play clip seconds `[t0, t1)` (speed derived). Choose `t0`/`t1` so each mark lands near its spoken cue: a mark at clip time `m` appears at frame `f0 + (m - t0) / (t1 - t0) * (f1 - f0)`. Keep speeds about 1.0 to 2.2 (typing up to about 2x, a fast list scroll up to about 2.8x), skip page loads, and reorder segments when the voice mentions things in a different order than the page shows them. `frameAtClipTime()` gives the frame of any event for SFX and pills.

Overlays (positioned with `cam.project()` so they stay glued to the page while the camera moves): `MarkBox` (lime box that draws on at the mark and leaves at the next scroll) and the click rings drawn by `CaptureView`. Callout pills follow the same projection.

## 8. Layouts A and B (A/B test)

Both use the same voice, captions, cover and CTA; `src/variant.tsx` provides the variant to scenes (`useVariant()`), `sfx(variant)` and B's zoom-through transition. Register `Reel` (A) and `ReelB`.

| | A: Databro + capture (proven) | B: full flow |
|---|---|---|
| Stage | `Rail` at top, lavender `SceneTitle` (one lime phrase), cream Ink `Card` browser frame (left 10, top 178, 880 x 860) with a browser bar (three dots, URL pill) and the capture at 844 x 768 inside, pills row at stage y 1058 | Slim 5-segment progress bar, numbered badge + repo pill, capture window 900 x 1018 at stage y 128 (ink border, lavender ring), star pill in its top-right corner |
| Callouts | Pills pop in the row under the frame on each mark | Pills pop next to the region on the page and follow the camera |
| Hook, setup, takeaway | Illustrated scenes | Capture continues (search results, a dim layer under illustrated cards) |
| Transitions | Brand slide | Zoom-through + swish |

Only A has been posted so far; B is still an open test.

## 9. Sound

| Moment | SFX (volume) |
|---|---|
| Typing | `keyboard-typing` (0.34) for the typed span |
| Click | `mouse-click` (0.48); B also `sfx/swish.wav` (0.14) 10 frames before |
| Mark | `callout-ding` (0.22), then `pop-up` (0.30) 4 frames later |
| Segment cut (B) | `sfx/swish.wav` (0.16) |
| Scene transition | `whoosh-transition` (0.2); B adds `sfx/swish.wav` (0.22) |
| Counter climbing | `progress-ticks` (0.16 to 0.18) |
| Payoff ("yang terakhir ini juaranya") | `sfx/riser.wav` (0.3) ending on the word, `sfx/impact.wav` (0.42) on it |

`sfx/*.wav` are bundled in `public/sfx/` (regenerate with `scripts/make_sfx.py`). Keep all SFX under the -14 LUFS voice; no BGM.

## 10. Roadmap listicle structure (the proven reel shape)

The posted reel earned its saves with an ordered path, a cited reason, one proof per item shown on the real site, the best item last, and a time-boxed plan. Its data also said what to fix, so build new ones like this:

| Beat | Final length (1.1x voice) | Screen |
|---|---|---|
| Hook | 2 to 3 s | Frame 1 already shows the payoff (the whole list, or the shock count such as "69.5k repositories"), big hook text from 0.0 s; never an empty title card or an empty page |
| Setup | at most 4.5 s | One cited fact on a number card + one shared pain; the rail of steps appears |
| Items (3 or 4) | 6 to 7 s each | Capture: search typed, result opened, zoom to one proof; the comment question is asked by item 2 |
| Payoff | 6 to 8 s | Strongest item last, riser + impact |
| Takeaway + CTA | about 5 s | The plan (one resource per month), save, follow for the next list |

Total 40 to 55 s. The first run was 78.6 s with a 13 s setup: 1.3% watched to the end and most viewers left at 0:02.

## 11. Checks and pitfalls

- [ ] Every clip is 1200 x 1360, `yuv420p`, color range `tv` (`ffprobe`). Full-range `yuvj420p` clips crash Remotion's decoder ("Output changed"); `assemble.mjs` converts.
- [ ] Each mark was checked on an extracted frame (target visible, cursor on it, selection right).
- [ ] Review stills of every capture scene at a mark moment and mid-zoom.
- [ ] Nothing from a signed-in account is visible, or it was cropped and the creator was told.
- [ ] Render with `--concurrency=1 --offthreadvideo-cache-size-in-bytes=134217728` when free RAM is about 3 GB (Chrome otherwise runs out: "ERR_INSUFFICIENT_RESOURCES").
- [ ] `verify_sync.py` PASS on each rendered variant.
