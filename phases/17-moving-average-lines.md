# P17 · F9-B6 — Moving-average lines
- **Milestone:** M2
- **Covers:** F9-AC6
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. Add SMA 20, then EMA 50 → a blue and an orange line over the candles, each with its name next to the price axis and its latest value in a coloured box on the axis.
3. Zoom and pan → both lines stay on their candles; the price scale also fits the lines.
4. Remove SMA 20 → only the EMA line remains.

## Tasks
- [x] **T17.1 Draw a line through the visible values** — Covers: F9-AC6
  - Files: src/chart/Shape.ts, src/chart/PaintShapes.ts, src/chart/PaintShapes.test.ts, src/chart/ChartLine.ts (new), src/chart/lineShapes.ts (new), src/chart/lineShapes.test.ts (new)
  - Do: `Shape` gains `path {points: [x, y][], color, width}`; `PaintShapes` strokes it as one solid path (moveTo the first point, lineTo the rest). `ChartLine` = `{label, color, values}` (one value or `null` per candle). `lineShapes(line, viewport, range, plot)` = one path through the visible non-null values at `indexToX` / `priceToY`, width 2; no shape when fewer than two points are visible.
  - Done when: `npm test -- PaintShapes lineShapes` passes (path painted as moveTo + lineTo in its colour; nulls skipped; only visible candles used; positions match the candles; fewer than two points → no shape).
- [x] **T17.2 Fit the scale to the lines and label them** — Covers: F9-AC6
  - Files: src/chart/ChartView.ts, src/chart/visiblePriceRange.ts, src/chart/visiblePriceRange.test.ts, src/chart/lineLabelShapes.ts (new), src/chart/lineLabelShapes.test.ts (new), src/chart/chartShapes.ts, src/chart/chartShapes.test.ts, src/chart/RenderChart.ts, src/chart/RenderChart.test.ts, src/chart/DrawChartCandles.test.ts, src/chart/ZoomChart.test.ts, src/chart/PanChart.test.ts, src/chart/ResizeChart.test.ts, src/main.ts
  - Do: `ChartView` gains `lines: ChartLine[]`. `visiblePriceRange(candles, lines, from, to)` also includes the lines' visible non-null values. `lineLabelShapes(line, range, plot)`: at the line's latest non-null value, a box on the price axis in the line's colour with the value in white and the line's label in its colour just left of the axis; nothing when that value is outside the plot or there is none. `chartShapes(candles, lines, viewport, size)` draws grid/axes → candles → lines → line labels → last price; `RenderChart` passes `view.lines`. Tests that build a `ChartView` add `lines: []`.
  - Done when: `npm test -- visiblePriceRange lineLabelShapes chartShapes RenderChart` passes (range includes a line above the candles; label box/text at the latest value; outside → nothing; lines drawn after candles); `npm test` passes; `npm run build` exits 0.
- [x] **T17.3 Show SMA and EMA on the own chart** — Covers: F9-AC6
  - Files: src/chart/indicatorPalette.ts (new), src/chart/DrawChartIndicators.ts (new), src/chart/DrawChartIndicators.test.ts (new), src/main.ts
  - Do: `indicatorPalette` = the five line colours used today. `DrawChartIndicators(view, calculators, renderChart)` implements `IDrawIndicators`: for each indicator on the price pane (`indicatorLayouts[kind].pane === 0`; RSI's panel arrives in P18) it builds a `ChartLine` — label from `indicatorLabel`, colour `indicatorPalette[(id − 1) % 5]`, values from the kind's calculator on the closes — stores them in `view.lines` and renders. `main.ts` wires it for `?chart=own` in place of the do-nothing drawer.
  - Done when: `npm test -- DrawChartIndicators` passes (SMA and EMA become two labelled lines with their calculated values and colours by id; removing one leaves the other with its colour; RSI is not drawn on the price pane; renders once); `npm test` passes; `npm run build` exits 0; demo screenshots show both lines with labels, zoomed and after removing SMA.

## Review
- **Demo:** 2026-12-06 — passed against the production build with faked Twelve Data (headless Edge, `?chart=own`): adding SMA 20 and EMA 50 drew a blue and an orange line with "SMA 20 2844.14" and "EMA 50 2817.31" on the price axis — the same latest values the lightweight-charts chart showed for this data in M1; after 8 zoom steps and a 200 px drag both lines stayed on their candles; removing SMA 20 left only the orange EMA line and the list "EMA 50 ✕". Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - Fix during T17.2: `Array.findLast` is not in the ES2022 lib this project targets; used `filter(...).at(-1)`.
  - Line labels show the latest value even when the newest candle is panned out of view (as the last-price mark does); hidden only when that value is outside the visible prices.
  - `indicatorPalette` duplicates the palette inside the old `DrawIndicators`; P19 deletes the old drawer.
