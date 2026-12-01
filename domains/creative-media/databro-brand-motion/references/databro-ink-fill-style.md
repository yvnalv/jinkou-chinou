# Databro "Ink & Fill" Visual Standard

The approved look for every Databro visual: carousel covers, inner slides, the CTA end slide, and reel / video covers. It replaces the older outline-style slides (thin colored outlines on the black canvas). Approved on 2026-11-22 with the "Apa itu Vector Database?" carousel.

**Contents:** 1. The rule in one line · 2. Look and color roles · 3. Cover (two rotating options) · 4. Inner slides (panel rule, patterns) · 5. CTA end slide · 6. Reel and video covers · 7. Building it (starter kit) · 8. Gotchas · 9. Review checklist · 10. Reference files

Tables and charts have their own guide: `references/databro-tables-and-charts.md`.

---

## 1. The rule in one line

**Every visual is a filled object with a thick black ink edge and a slight hand-drawn wobble, never an empty outline floating on black.** If a slide feels empty, fill the shape, put the icon inside it, and give the label its own filled pill.

## 2. Look and color roles

| Element | Spec |
|---|---|
| Canvas | `#121212`, flat. Stays dark everywhere except the scene area of covers. |
| Ink | `#111111` edges: 3 to 6 px on cards, devices, dots, pills, tiles. Wobble filter on frames (`roughSoft`), stronger on scenery (`rough`). Never on text. |
| Objects | Cream `#F2EFEB` bodies (cards, boards, phones, code windows, headphones). Dim cream `#D9D5CF` for "the other / old way" cards and neutral pills. |
| Lime `#C1FF72` | The hero: "you", the query, the answer, the target node, facts in callout cards, number badges. One focus per visual. |
| Teal `#03DAC6` | Similar, good, recommended, the winning option. Also the tag outline on covers. |
| Lavender `#BB86FC` | Headlines on inner slides, the cover topic term, secondary clusters, the table surface. Lighter lavenders `#E4D2FF` / `#D1B0FF` / `#B98AF5` for stacked layers. |
| Greys `#8E8E93` / `#6E6E6E` | Far away, not relevant, discarded. Coral `#FF5757` only for failure ("0 hasil", errors). |
| Icons | React Icons (`react-icons/lu`), drawn in ink inside filled shapes, never floating alone. Filled icons (`react-icons/fa6`) only in the CTA engagement row. |
| Scenery | Your hand-made **teal scribble asset** (`teal-scribble.png`) behind cover scenes. Never redraw it with code (code-drawn scribbles look generated). |
| Type | Covers: Poppins 700. Inner slides: Open Sans headline 54 px lavender, body 29 px white, terms highlighted teal. Code: JetBrains Mono with ligatures off. |

Do not use: outline-only boxes or circles on black, thin 2 px lines as the main visual, glow or gradients (except the CTA assets), AI-generated images or clipart, emoji, stock photos.

## 3. Cover (carousel slide 1): two options that rotate

Both options share one layout (exact values live in `assets/carousel-starter/src/cover.tsx`):

| Part | Spec |
|---|---|
| Lockup | Avatar + Databro / Belajar Data Science top-left, `@databro.id` top-right. |
| Tag | Outlined teal pill, ALL CAPS, Poppins 700 19 px: `KONSEP DASAR`, `STUDI KASUS`, `TUTORIAL`, `TIPS`, `RAG SERIES`... |
| Title | Poppins 700, 80 px, line height 1.04, 3 lines: **topic term in lavender** on line 1, then 1 or 2 **cream** lines that finish the promise (`Vector Database` / `dan Cara Spotify` / `Nebak Selera Kamu`). About 18 characters per line max. |
| Subline | Poppins 400, 31 px, cream, at most 2 lines. |
| Scene | Bottom half, full bleed: teal scribble asset, a lavender table in perspective (feed) or a 9:16 ground (reels, `references/databro-video-cover-spec.md` section 3.1), the hero object, one supporting object, 2 or 3 floating accents (cream / lavender notes or icons, one lime sparkle). |

| Option | Hero | Use when | Reference |
|---|---|---|---|
| **A: Scene** (`coverType: "scene"`) | An everyday object tied to the topic, showing the topic's UI: a phone with a recommendation list, a laptop with a chart, a notebook with a formula. | The hook is a relatable moment. | `ink-fill/covers/option-a-scene.jpg` |
| **B: Board** (`coverType: "board"`) | A cream board on two legs with the core idea drawn as filled shapes (map, flow, comparison), plus a small supporting object in front. | The idea is easiest to grasp as a diagram. | `ink-fill/covers/option-b-board.jpg` |

**Rotation:** use the other option from the last delivered post. Every delivered `content-spec.json` records `"coverType"`; read the most recent one in `OneDrive\03. Databro\Contents\Instagram\Feed\` (and `Reels\`) before planning. When unsure, ask. New options from the user get added to this table as Option C, D... and join the rotation.

## 4. Inner slides

Layout stays the published one (lockup, content column x 108, width 864, top 155, lavender headline, white body).

### Panel rule: fill always, panels only for objects

Covers are always the full ink scene. On inner slides, decide per visual:

| The visual is... | Treatment | Examples |
|---|---|---|
| A **real object**: a screen or result list, code window, quote, number card, content card, fact callout, document | A filled card (cream, dim cream, teal, lime) with the wobbly ink frame (`InkCard`, `InkCodeWindow`, `InkNote`) | Search result cards, code window, math boxes, Exact vs HNSW cards, quote card |
| A **diagram**: map, vectors, layers, flow, chart, table | **No panel.** Filled shapes straight on the dark canvas; connectors and arrows in cream; filled pills for labels; ink edges only where they sit on a colored fill | Taste map, angle diagrams, HNSW layers, every table except Paper, every chart |

Never outline-only shapes on black in either case. Ink edges vanish on the dark canvas, so a shape on black is defined by its fill.

### Patterns

| Slide job | Ink & Fill pattern | Reference |
|---|---|---|
| Comparison / old vs new | Lavender query card, two cream result cards (object panels), then a table chosen from the table guide (Tile for a versus with a winner). | `inner/02-object-cards-tile-table.jpg` |
| Concept map / clusters | On canvas: tinted zone (no edge), filled dots with ink icons, cream connector lines, cluster pills; a code window for the data form; a lime fact card with source. | `inner/03-map-on-canvas.jpg` |
| Mechanism / math | On canvas: cream arrows with a filled wedge, score pills; then number cards (cream boxes, result box teal). | `inner/04-angle-diagrams-number-cards.jpg` |
| Process / structure | On canvas: filled lavender layers, cream dots, lime path with an ink casing; two filled content cards (dim vs teal); lime fact card. | `inner/05-layers-on-canvas.jpg` |
| Code | `InkCodeWindow`: cream frame with three filled dots and a file name, dark code body; explained tokens as lime pills; alternatives as cream pills. | `inner/06-code-window.jpg` |
| Takeaways | Lime number badges with ink edge, lime point titles, white body; quote on a cream card with a lavender quote badge, serif ink text. | `inner/07-takeaways-quote.jpg` |
| Table or chart | Pick from `references/databro-tables-and-charts.md` (6 table styles by content, 15 chart types by question). | `tables/`, `charts/` |

Mark illustrative numbers and maps on the slide (`ilustrasi`, `skor kemiripan: ilustrasi`).

## 5. CTA end slide (last slide of every carousel)

Fixed layout, built only from the brand assets in `assets/carousel-starter/public/` (full-canvas transparent overlays, already positioned): `cta-chevrons.png` (glitch chevrons top-right and left), `cta-avatar-glow.png` (avatar in the cyan-to-magenta glow ring), `cta-grid.png` (neon grid floor). Never redraw these with code.

* Lockup and handle as on every slide.
* Headline: Poppins 700, 52 px, cream, centered, top about 878, **at most 2 lines**. The words change per topic: a short question tied to the post or a share invitation ("Kalau udah paham, bisa share ke temen kalian, bro!", "Pernah kaget sama rekomendasi yang pas banget, bro?").
* Engagement row at y 1132: cream speech bubble with filled comment, heart, user icons + "Like, comment, & share konten ini bro!" on the left; "Simpan biar ngga lupa!" + notched cream bookmark on the right. This row text is fixed.
* The glow and gradient in these assets are the only allowed exception to the flat-color rule.

Reference: `ink-fill/cta/cta-reference.jpg` (from the user), `ink-fill/cta/cta-example.jpg` (built with the starter).

## 6. Reel and video covers

Every reel / TikTok / Shorts cover uses the same Ink & Fill cover at 9:16 (`<Cover format="reel">`): identical tag, title and subline, the same scene shifted down, the scribble stretched to the bottom, lockup at top 108 / side 100, and a short ground under the hero instead of the full-length table (short desk, desk mat, ground shadow; `references/databro-video-cover-spec.md` section 3.1). Title and the hero's key part stay inside **Y 380 to 1500** (3:4 profile crop and feed preview); the table area under it sits behind the platform UI. The reel cover follows the same A / B rotation as carousels. Reference: `ink-fill/covers/reel-cover-option-a.jpg`. Details: `references/databro-video-cover-spec.md`.

## 7. Building it (starter kit)

Start every carousel or cover from `assets/carousel-starter/` (README inside): copy the folder, `npm install`, write the post in `src/post.tsx` following `src/example-vector-database.tsx`, register it in `src/Root.tsx`, `npm run typecheck`, `npm run render`.

| File | What it gives you |
|---|---|
| `src/theme.tsx` | Tokens, fonts, `Lockup`, `Slide`, `Headline`, `Body`, `Hi`. |
| `src/ink.tsx` | `InkFilters`, `ScribbleBackdrop`, `InkCard`, `InkPill`, `InkDot`, `InkTile`, `InkBadge`, `InkNote`, `InkCodeWindow`. |
| `src/scene.tsx` | `InkTable`, `InkPhone`, `InkBoard`, `Headphones`, `FloatNote`, `Sparkle`, and the 9:16 grounds `ShortDesk`, `DeskMat`, `GroundShadow`, `BookStack`, `Mug`, `InkLaptop`. |
| `src/cover.tsx` | `Cover` (feed 1080x1350 or reel 1080x1920). |
| `src/cta.tsx` | `CtaSlide` (only the headline is a prop). |
| `src/tables.tsx` | `GridTable`, `TileTable`, `PaperTable`, `DataFrameTable`, `MetricTable`, `CheckMatrix`. |
| `src/charts.tsx` | Chart kit: line, area, column, ranking, grouped, segmented, donut, histogram, box plot, scatter, heatmap, confusion matrix, distribution curve, ROC, stat tiles; `pearson()`, `rocAuc()`. |
| `src/ref-tables.tsx`, `src/ref-charts.tsx` | The table and chart reference sheets (stills `TableA`..`TableF`, `Chart01`..`Chart15`). |
| `src/example-vector-database.tsx` | The approved reference post: both cover options, slides 2 to 7, CTA. |

New scene objects (laptop, notebook, mug, server rack...) follow the same recipe: cream body, 5 to 6 px ink edge, filled color details, `filter: url(#rough)` or `url(#roughSoft)` on the drawing only.

## 8. Gotchas (all found in production)

* Mount `<InkFilters />` on every slide; the wobble is referenced by id.
* Put the wobble on frames, not on text (`InkCard` already splits frame and content).
* A wobbled shape that touches the frame edge samples transparent pixels and leaves a seam: draw it past the edge (the table already does).
* JetBrains Mono turns `<=>`, `->`, `!=` into ligatures: keep `fontVariantLigatures: 'none'` and `fontFeatureSettings: '"liga" 0, "calt" 0'` on code.
* SVG `<marker>` arrowheads need `markerUnits="userSpaceOnUse"` or they scale with the stroke width.
* Ink edges vanish on the dark canvas: anything that needs an edge sits on cream, teal or lavender, or is itself filled.
* Changing a shared piece (pivot, size) moves it on every cover that uses it: re-render the approved references and compare before delivering.

## 9. Review checklist

- [ ] No outline-only visual on black; every shape is filled, icons sit inside shapes, labels are pills.
- [ ] Panel rule: cards only for objects, diagrams on the canvas.
- [ ] Tables and charts follow `databro-tables-and-charts.md` (style by content, type by question, real grid, honest numbers).
- [ ] One lime focus per visual; teal = similar / good; grey = far; coral only for failure.
- [ ] Cover: tag, lavender topic + cream lines, subline, scene on the scribble asset; option is the other one from the last post; `coverType` recorded.
- [ ] Inner slides keep the published layout and use the patterns in section 4; illustrative values are labeled.
- [ ] CTA built from the three assets; headline 2 lines max; engagement row unchanged.
- [ ] Reel cover is the same cover at 9:16, checked in the 3:4 crop.
- [ ] Zero em-dashes and en-dashes; "kamu/kita"; code renders without ligatures.

## 10. Reference files

`assets/brand-kit/references/ink-fill/`:

* `covers/option-a-scene.jpg`, `covers/option-b-board.jpg`, `covers/reel-cover-option-a.jpg`: the approved covers.
* `style/published-heatmap-cover.jpg`, `style/published-boxplot-cover.jpg`, `style/published-study-case-cover.jpg`: the user's published covers that define the filled style (big two-tone title, filled illustration filling the lower half, outlined tag, hand-drawn scene).
* `inner/02-object-cards-tile-table.jpg` to `inner/07-takeaways-quote.jpg`: approved inner slides (panel rule applied).
* `tables/a-grid.jpg` to `tables/f-check-matrix.jpg`: the six table styles.
* `charts/01-line.jpg` to `charts/15-stat-tiles.jpg`: the fifteen chart types.
* `cta/cta-reference.jpg`, `cta/cta-example.jpg`: the CTA end slide.
