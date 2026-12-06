# P18 · F9-B7 — RSI panel
- **Milestone:** M2
- **Covers:** F9-AC7
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. Add RSI 14 → a panel under the price chart (about a quarter of the height) with a 0–100 axis, dashed lines at 30 and 70 and a purple "RSI 14" line with its latest value on the axis; the time labels sit under the panel.
3. Zoom and pan → the RSI line stays lined up with the candles above it.
4. Remove RSI 14 → the panel disappears and the price chart fills the space again.

## Tasks
- [x] **T18.1 Split the chart into a price area and a panel** — Covers: F9-AC7
  - Files: src/chart/paneLayout.ts (new), src/chart/paneLayout.test.ts (new), src/chart/chartLayout.ts
  - Do: `chartLayout.panelShare` = 0.25. `paneLayout(size, hasPanel)` returns `{price, panel}` plot areas: both as wide as the canvas minus the price axis; without a panel the price area takes all the height above the time axis and `panel` is `null`; with a panel the price area keeps 75 % of that height and the panel the 25 % right below it.
  - Done when: `npm test -- paneLayout` passes (no panel → price fills, panel null; panel → 75 % / 25 % split, panel starts where price ends, both end above the time axis).
- [x] **T18.2 Draw the panel: fixed scale, guide lines, its lines** — Covers: F9-AC7
  - Files: src/chart/ChartPanel.ts (new), src/chart/panelShapes.ts (new), src/chart/panelShapes.test.ts (new), src/chart/chartColors.ts
  - Do: `ChartPanel` = `{lines, range, guides}`. `panelShapes(panel, viewport, plot)`: a border along the panel's top, the price axis for the range widened by 5 % on each side (so 0 and 100 stay inside), a dashed grey (`chartColors.guide` `#9e9e9e`) line across the panel at each guide, then `lineShapes` and `lineLabelShapes` for each line on that scale.
  - Done when: `npm test -- panelShapes` passes (labels include 0 and 100; dashed lines at the y of 30 and 70; a line drawn inside the panel's area; top border at the panel's top).
- [x] **T18.3 Show RSI in the panel** — Covers: F9-AC7
  - Files: src/chart/ChartView.ts, src/chart/chartShapes.ts, src/chart/chartShapes.test.ts, src/chart/RenderChart.ts, src/chart/RenderChart.test.ts, src/chart/DrawChartIndicators.ts, src/chart/DrawChartIndicators.test.ts, src/chart/DrawChartCandles.test.ts, src/chart/ZoomChart.test.ts, src/chart/PanChart.test.ts, src/chart/ResizeChart.test.ts, src/main.ts
  - Do: `ChartView` gains `panel: ChartPanel | null`. `chartShapes(candles, lines, panel, viewport, size)` uses `paneLayout`: price shapes in the price area, the time axis under everything with its grid lines through both areas, and `panelShapes` when there is a panel. `RenderChart` passes `view.panel`. `DrawChartIndicators` puts indicators of pane 1 (RSI) into `view.panel` with that pane's range and guides from `indicatorLayouts`, or sets `null` when there are none. Tests that build a `ChartView` add `panel: null`.
  - Done when: `npm test -- chartShapes RenderChart DrawChartIndicators` passes (RSI → panel with range 0–100 and guides 30/70, not on the price pane; no RSI → panel null; with a panel the price area ends at 75 % and the time labels sit under the panel); `npm test` passes; `npm run build` exits 0; demo screenshots show the panel, the panel after zoom/pan, and the full-height price chart after removing RSI.

## Review
- **Demo:** 2026-12-06 — passed against the production build with faked Twelve Data (headless Edge, `?chart=own`): with SMA 20, EMA 50 and RSI 14 the price chart keeps the top three quarters and a panel below shows the 0–100 scale, dashed lines at 30 and 70 and "RSI 14 63.03" (the same latest RSI the lightweight-charts chart showed in M1), with the time labels under the panel; after 10 zoom steps and a 300 px drag the RSI line stayed lined up with the candles above; removing RSI 14 gave the price chart the full height again with the list "SMA 20 ✕". Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - All pane-1 indicators share one panel and its scale (only RSI today); a second panel kind would need `ChartPanel` per pane.
