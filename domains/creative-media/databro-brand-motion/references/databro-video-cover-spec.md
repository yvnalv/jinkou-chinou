# Databro Video Cover Spec

Every Databro Reels, TikTok, Shorts, or other video deliverable ships with a dedicated **cover image**. Platforms show the cover in the profile grid, the feed preview, and share sheets. A frame grabbed from the video (mid-animation, with a burned-in caption) looks unfinished there, so the cover is designed on purpose.

Since 2026-11-22 video covers use the **Ink & Fill** cover, the same one as carousel slide 1 (`references/databro-ink-fill-style.md`, sections 3 and 6). One look across feed and reels keeps the profile grid consistent.

## 1. Deliverable

| Video aspect ratio | Cover size | Build |
|---|---|---|
| `9:16` (Reels / TikTok / Shorts) | `1080x1920` | `<Cover format="reel">` |
| `4:5` (feed video) | `1080x1350` | `<Cover format="feed">` |
| `1:1`, `16:9` | `1080x1080`, `1920x1080` | Same parts, re-laid out by hand; ask the user first. |

* Copy `assets/carousel-starter/src/{theme,ink,scene,cover}.tsx` and `assets/carousel-starter/public/*` into the video project (or render the cover from a copy of the starter itself) and register a `Still` (`ReelCover`, 1080x1920).
* Render it as a still (`npx remotion still src/index.ts ReelCover out/cover.png`, or `node scripts/render.mjs ReelCover` in the starter) and deliver `cover.png` next to the video files; record it in the content spec with `"coverType": "scene"` or `"board"`.
* Plan the cover in the storyboard step (tag, topic + title lines, subline, option, scene objects) and show it to the user with the scene plan.

## 2. Layout (9:16)

| Layer | Spec |
|---|---|
| Canvas | `#121212`. |
| Lockup + handle | Top 108, side 100 (same as `DatabroBaseCanvas`). |
| Captions | None. A cover never shows Closed Captions. |
| Tag | Outlined teal pill, ALL CAPS, at top 360. |
| Title | Poppins 700, 80 px: topic term lavender on line 1, 1 or 2 cream lines. Short questions work better on reels: pass `title` with 3 short lines and the topic term in lavender (`Siap jadi` / `AI Engineer` / `di 2027?`), and keep the subline to one line (`Mulai dari 5 repo GitHub ini.`). |
| Subline | Poppins 400, 31 px, cream, at most 2 lines. |
| Scene | The cover's 1080x1350 scene shifted down 250 px; teal scribble stretched to the bottom; a **9:16 ground** (section 3.1), never the full-length table; Option A hero object or Option B board, supporting object, accents. |

### Safe area

Keep the tag, title, subline, and the hero's key part (the phone screen rows, the board diagram) inside **Y 380 to 1500** and **X 100 to 980**:

* The Instagram profile grid crops 9:16 covers to 3:4 (`1080x1440`, about Y 240 to 1680).
* The 4:5 feed preview shows about Y 285 to 1635.
* TikTok and Reels overlay buttons on the right rail and text at the bottom of the full-screen view; the table area below Y 1500 sits under them.

## 3. Options and rotation

The same two options as the carousel cover, in the same rotation (the other option from the last delivered post, read from the latest `content-spec.json` `coverType`):

| Option | Hero |
|---|---|
| **A: Scene** | An everyday object showing the topic's UI (phone, laptop, notebook) with a supporting object. |
| **B: Board** | A cream board with the core idea drawn as filled shapes, a small object in front. |

### 3.1 Grounds at 9:16

On 9:16 the full-length `InkTable` stretches into a flat purple slab down to the frame edge, which the creator rejected (2026-12-01). Reel covers stand the hero on one of these grounds from `src/scene.tsx` instead, so the teal scribble carries the lower frame (as on the published Studi Kasus cover):

| # | Ground | Pieces | Use when |
|---|---|---|---|
| 1 | Short desk | `ShortDesk` (lavender) + `Mug` | Closest to the brand scene; default when unsure |
| 2 | No table | `GroundShadow` + `BookStack` | Learning and resource topics; lightest |
| 3 | Big hero | `GroundShadow` + a hero about 25% larger, two cards popping out of its screen | Lists and products; strongest thumbnail |
| 4 | Desk mat | `DeskMat` + `Mug` | Keeps a lavender touch without a slab |
| 5 | Dark desk | `ShortDesk` with charcoal colors (`#2E2E2E` top, `#1E1E1E` front, cream hatch) | Lavender reserved for the title |

Show the creator the options when a cover is new territory, then record the chosen ground with the cover. Feed covers (4:5) keep `InkTable`. The laptop hero is `InkLaptop` (wobble on the frame only, screen text crisp).

## 4. Rules

* Same brand rules as the video: Ink & Fill (filled shapes, ink edges, icons inside shapes), React Icons, zero em-dashes and en-dashes, "kamu/kita" (never "lo/gue").
* The teal scribble is the brand asset, never redrawn in code.
* The cover text matches the video's topic and the first line of the post caption.
* The cover must make sense without sound and without the video.

## 5. Checklist

- [ ] `cover.png` rendered at the video's size from the `Cover` template.
- [ ] Tag, lavender topic + cream title, subline, Ink & Fill scene on the scribble asset; option rotated and recorded as `coverType`.
- [ ] No captions on the cover; lockup and handle present.
- [ ] 9:16 covers use a ground from section 3.1, not the full-length table.
- [ ] Viewed both full frame and the 3:4 crop (`crop=1080:1440:0:240`); nothing important is cut.
- [ ] Saved next to the video files and listed in the content spec.

Reference: `assets/brand-kit/references/ink-fill/covers/reel-cover-option-a.jpg`.
