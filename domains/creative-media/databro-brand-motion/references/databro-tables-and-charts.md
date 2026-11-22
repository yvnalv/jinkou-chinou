# Databro Tables and Charts

How Databro shows structured data on slides: six table styles, fifteen chart types, how to pick one, and the specs that keep them on-brand. Approved 2026-11-22. Components: `assets/carousel-starter/src/tables.tsx` and `src/charts.tsx`; reference sheets (one slide per style, with "Kapan dipakai" and spec): `assets/brand-kit/references/ink-fill/tables/` and `charts/`, re-rendered by the starter's `Table*` and `Chart*` stills.

**Contents:** 1. Placement rules · 2. Tables: pick by content · 3. Table specs · 4. Charts: pick by question · 5. Chart rules · 6. Color jobs and palette check · 7. Honest numbers · 8. Review checklist

---

## 1. Placement rules

* Tables and charts are **diagrams**: they sit directly on the dark canvas (no cream panel), except Table C (Paper), which is for when the table is an object.
* Every table is a **real grid** with a filled header row: visible cells, never just horizontal rules between rows.
* One table or one chart per slide, with the slide's headline saying what to look at.
* Text never wears a data color (labels, values and axis text are cream, white or grey); identity comes from the filled mark next to it. Exceptions: lavender row-label tiles and teal header tiles carry ink text inside the fill.

## 2. Tables: pick by content

| Content | Style | Reference |
|---|---|---|
| Text comparison, definitions, summary, 2 to 4 columns | **A Grid** (default) | `tables/a-grid.jpg` |
| Versus between two options with one clear winner | **B Tile** (winner column tinted teal) | `tables/b-tile.jpg` |
| The table is an object: worksheet, document, a table inside a scene or on a board | **C Paper** | `tables/c-paper.jpg` |
| Real dataset rows, `df.head()`, many numbers, one row to point at | **D DataFrame** | `tables/d-dataframe.jpg` |
| Numeric scores or benchmarks per option | **E Metric** | `tables/e-metric.jpg` |
| Features x options with yes / no / not applicable | **F Check matrix** | `tables/f-check-matrix.jpg` |

Use combinations by context: a post can show B on one slide and D on another. If more than about 6 rows or 4 value columns are needed, split the table or move the detail to the caption.

Applied example: the vector database post uses B on slide 2 ("Database biasa vs Vector database", the vector database column is the winner).

## 3. Table specs

| Style | Spec |
|---|---|
| A Grid | Teal `#03DAC6` header with ink bold text; 2px white cell lines all round; first column lavender bold labels; body white Poppins 19px; padding 14/16. The published Databro table. |
| B Tile | Every cell a filled rounded tile (radius 12), 8px gaps, no lines; header tiles dim cream vs teal; label tiles lavender with ink text; body tiles `#1E1E1E`; winner column tinted teal (18%). No ink edges (invisible on dark). |
| C Paper | Cream `InkCard` with wobbly ink frame; ink 2.5px grid; teal header, dim-cream first column; all text ink. |
| D DataFrame | Notebook look: header `#262624`, zebra rows `#1F1F1E` / `#191918`, rules `#3B3B39`, JetBrains Mono 17px, ligatures off, numbers right-aligned, grey index column, one highlighted row (lime text + 6px lime bar + 12% lime tint), caption `N rows x M columns`. |
| E Metric | Grid A plus a filled bar under each value (track `#2A2A2A`); best value per column = lime pill + lime bar; fixed 40px value row so bars align. |
| F Check matrix | Tiles like B; header tiles colored per option; badges 44px filled with ink edge and ink icon: teal check = yes, coral x = no, grey minus = not applicable; a legend or source line underneath. |

## 4. Charts: pick by question

Form first, color last (dataviz method). Sometimes the answer is not a chart.

| The question | Chart | Reference |
|---|---|---|
| How did it change over time / steps? (max 3 series) | **01 Line** | `charts/01-line.jpg` |
| How big did one volume get over time? | **02 Area** | `charts/02-area.jpg` |
| How do a few categories compare (2 to 7)? | **03 Column** | `charts/03-column.jpg` |
| What ranks highest? Long labels? (4 to 10 rows) | **04 Ranking** (horizontal, sorted) | `charts/04-ranking.jpg` |
| Two or three measures per category side by side? | **05 Grouped column** | `charts/05-grouped-column.jpg` |
| What is the whole made of, compared across rows? | **06 100% segmented** | `charts/06-segmented-100.jpg` |
| What is one whole made of (3 to 5 clearly different parts)? | **07 Donut** | `charts/07-donut.jpg` |
| What does one variable's distribution look like? | **08 Histogram** | `charts/08-histogram.jpg` |
| How do distributions compare across groups (2 to 5)? | **09 Box plot** | `charts/09-box-plot.jpg` |
| Are two variables related? | **10 Scatter + trend** | `charts/10-scatter-trend.jpg` |
| How do many variables correlate? | **11 Correlation heatmap** | `charts/11-correlation-heatmap.jpg` |
| How did a classifier do (right, false alarm, missed)? | **12 Confusion matrix** | `charts/12-confusion-matrix.jpg` |
| What does a distribution concept mean (normal, z, interval)? | **13 Distribution curve** | `charts/13-distribution-curve.jpg` |
| Which model is better across thresholds? | **14 ROC / PR curve** (PR for imbalanced data) | `charts/14-roc-pr-curve.jpg` |
| Is the story one number (or a 2-part split, or one bar)? | **15 Stat tiles** | `charts/15-stat-tiles.jpg` |

Never: dual-axis charts (two y-scales), pies with 2 slices or close values, rainbow scales, 3D, a number on every point.

## 5. Chart rules

Post scale: a 1080 px slide is seen at about 400 px on a phone, so dashboard specs are doubled.

* **Marks are filled, never outlined.** Bars, boxes, dots, tiles and areas are fills; touching marks are separated by a 4px gap in the canvas color (`#121212`), dots and end-markers carry a 3px canvas-color ring. No ink edges on chart marks (pills and badges are the exception).
* **Sizes:** lines 4px with round joins; markers r 8 to 9; bars at most 48px thick with a 6px rounded data-end and a square baseline; gridlines 2px solid `#2A2A2A`, baseline `#5E5E5E`; area wash 16%.
* **Labels:** a legend for 2+ series (line keys for lines, square swatches for fills) plus selective direct labels (line end values, bar values, the one extreme); a single series has no legend. Tick labels Poppins 17px grey; axis titles 15 to 16px grey.
* **One callout per chart:** a lime pill with ink edge and ink text at the moment the slide is about (peak, overfit point, mean, r value). Place it inside the plot, clear of marks and lines.
* **Reference lines** (mean, random baseline) may be dashed; gridlines never are.
* Indonesian number format on slides: `84,4%`, `71.065`, `0,87`.

## 6. Color jobs and palette check

| Job | Colors |
|---|---|
| Categorical (identity), fixed order, max 3 | teal `#03DAC6` -> lavender `#BB86FC` -> lime `#C1FF72`; more series fold into "Lainnya" grey or small multiples |
| Emphasis (one series) | all marks teal, the one that matters lime; de-emphasised context grey `#5E5E5E` |
| Sequential (magnitude) | one hue: dark teal -> teal |
| Diverging (polarity, correlation) | coral `#FF5757` (negative) <- grey `#2E2E2E` (zero) -> teal (positive), with a scale legend |
| Status (good / bad) | teal good, coral bad, always with an icon or label (check / x, TN/FP/FN/TP, arrow + text) |

Validated with the dataviz skill's `validate_palette.js` against `#121212`: teal/lavender adjacent CVD separation dE 15.0 (deutan), normal-vision dE 28.3, all colors contrast >= 3:1. The bright brand steps sit above the validator's lightness band; accepted as a brand exception and covered by the secondary encoding above (legend + direct labels, text in text colors). Grey is never a categorical series (fails the chroma floor); it only means "other" or "de-emphasised".

## 7. Honest numbers

* Real data names its source on the slide (the confusion matrix reference uses the real Credit Card Fraud results from the Databro Precision vs Recall series).
* Example numbers carry `data ilustrasi` / `angka ilustrasi`.
* Derived annotations are computed from the plotted data, never typed in: Pearson r (`pearson()`), histogram mean, ROC AUC (`rocAuc()`), percentages in segmented bars and donuts.

## 8. Review checklist

- [ ] Table style chosen by content (section 2); real grid with filled header; on canvas unless it is an object (C).
- [ ] Chart type chosen by question (section 4); no dual axis, no 2-slice pie, no rainbow, no 3D.
- [ ] Fills, canvas gaps and rings instead of outlines; sizes from section 5.
- [ ] Legend for 2+ series, selective direct labels, one lime callout, text never in data color.
- [ ] Color jobs from section 6; max 3 categorical series.
- [ ] Source or "ilustrasi" under every table and chart; derived numbers computed.
- [ ] Rendered and looked at: no label collisions, nothing clipped at the plot edge.
