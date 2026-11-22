# Databro carousel starter (Ink & Fill)

Remotion stills project for Databro 4:5 carousels, the CTA end slide, and 9:16 reel / video covers in the approved Ink & Fill style (`references/databro-ink-fill-style.md`).

## Use it

1. Copy this folder to a working location outside OneDrive (for example `jinkou-chinou/outputs/databro-<topic>-carousel/`), then `npm install`.
2. Create `src/post.tsx` for the new topic. Copy the patterns you need from `src/example-vector-database.tsx`:
   * cover: `<Cover tag topic rest subline>` with an Option A scene (`InkTable` + `InkPhone` + supporting object + accents) or an Option B board (`InkTable` + `InkBoard` + small object + accents), whichever the last post did not use;
   * inner slides: `Slide` + `<InkFilters />` + `Headline` / `Body` + kit pieces from `src/ink.tsx`; cards only for objects, diagrams on the canvas; tables from `src/tables.tsx` and charts from `src/charts.tsx` (pick with `references/databro-tables-and-charts.md`);
   * last slide: `<CtaSlide headline="..." />`.
3. Register the slides in `src/Root.tsx` as `Slide01`..`SlideNN` (4:5, 1080x1350) and, for a reel, `ReelCover` (`format="reel"`, 1080x1920).
4. `npm run typecheck`, then `npm run render` (or `node scripts/render.mjs Slide03 ReelCover` for some). PNGs land in `out/<id>.png` at 2.5x (2700x3375, reels 2700x4800).
5. Look at every PNG before delivering; deliver `out/SlideNN.png` as `slides/NN.png`.

## Files

| Path | Purpose |
|---|---|
| `src/theme.tsx` | Tokens, fonts (Open Sans, Poppins, Noto Serif, JetBrains Mono), `Lockup`, `Slide`, `Headline`, `Body`, `Hi`. |
| `src/ink.tsx` | Ink & Fill kit: wobble filters, scribble backdrop, cards, pills, dots, tiles, badges, fact card, code window. |
| `src/scene.tsx` | Cover scene pieces: table, phone, board, headphones, floating notes, sparkle. |
| `src/cover.tsx` | `Cover` template for feed (1080x1350) and reel (1080x1920). |
| `src/cta.tsx` | `CtaSlide`, the fixed CTA end slide. |
| `src/tables.tsx` | Six table styles (Grid, Tile, Paper, DataFrame, Metric, Check matrix). |
| `src/charts.tsx` | Chart kit (15 types) with post-scale specs and computed annotations. |
| `src/ref-tables.tsx`, `src/ref-charts.tsx` | Reference sheets for the tables and charts (stills `TableA`..`F`, `Chart01`..`15`). |
| `src/example-vector-database.tsx` | The approved reference post (both cover options, slides 2 to 7, CTA). |
| `src/Root.tsx`, `src/index.ts` | Composition registry and entry point. |
| `scripts/render.mjs` | Bundles once and renders the chosen compositions at 2.5x. |
| `public/databro-avatar.jpg` | Avatar for the lockup. |
| `public/teal-scribble.png` | Hand-made teal scribble backdrop (brand asset, transparent, 1080x1350). |
| `public/cta-chevrons.png`, `public/cta-avatar-glow.png`, `public/cta-grid.png` | CTA end slide overlays (brand assets, transparent, 1080x1350, already positioned). |
| `package.json`, `tsconfig.json`, `remotion.config.ts` | Pinned Remotion 4.0.542, React 18.3.1, react-icons 5.4.0. |

Tested: this exact folder renders the reference post plus the table and chart sheets (32 stills); the inner, table and chart slides are pixel-identical to the approved renders.
