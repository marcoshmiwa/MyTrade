# P14 · F9-B3 — Zoom
- **Milestone:** M2
- **Covers:** F9-AC3
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. Scroll the mouse wheel up over a candle → fewer, wider candles; the candle under the cursor stays under it.
3. Scroll down → more, narrower candles, until all 500 are visible; further scrolling changes nothing.

## Tasks
- [x] **T14.1 Zoom maths** — Covers: F9-AC3
  - Files: src/chart/zoomViewport.ts (new), src/chart/zoomViewport.test.ts (new), src/chart/chartLayout.ts
  - Do: `zoomViewport(viewport, candleCount, plot, anchorX, factor)`: new bar spacing = `barSpacing × factor`, kept between "all candles fit" (`plot.width / candleCount`) and `chartLayout.maxBarSpacing` (50). The candle whose slot holds `anchorX` gets its centre back at `anchorX` (rounded to a whole candle, so it stays under the cursor). `to` is kept within `[min(count, visible), count]`, and `from = max(0, to − visible)`.
  - Done when: `npm test -- zoomViewport` passes (zoom in → fewer candles, the anchored candle's slot still holds `anchorX`; zoom out → more candles; zooming out far → all candles, from 0 to count; spacing never above 50; newest never past the right edge).
- [x] **T14.2 Keep the chart's view and redraw it** — Covers: F9-AC3
  - Files: src/chart/ChartView.ts (new), src/chart/RenderChart.ts (new), src/chart/IRenderChart.ts (new), src/chart/RenderChart.test.ts (new), src/chart/DrawChartCandles.ts, src/chart/DrawChartCandles.test.ts, src/main.ts
  - Do: `ChartView` = `{candles, viewport}`, one object shared by the chart classes. `RenderChart(canvas, paintShapes, view).execute()` paints `chartShapes` for the view at the canvas size. `DrawChartCandles(canvas, view, renderChart)` stores the candles, resets the viewport with `initialViewport` and renders. `main.ts` wires them for `?chart=own`.
  - Done when: `npm test -- RenderChart DrawChartCandles` passes (render paints the view's shapes at the canvas size; drawing candles stores them, resets the viewport to the newest that fit and renders once); `npm test` passes; `npm run build` exits 0.
- [x] **T14.3 Zoom with the mouse wheel** — Covers: F9-AC3
  - Files: src/chart/ZoomChart.ts (new), src/chart/IZoomChart.ts (new), src/chart/ZoomChart.test.ts (new), src/main.ts
  - Do: `ZoomChart(canvas, view, renderChart).execute(anchorX, zoomIn)`: factor 1.1 in or 1/1.1 out, `zoomViewport` on the plot (canvas minus the price axis), then render; does nothing without candles. `main.ts`: a non-passive `wheel` listener on the canvas calls it with `offsetX` and `deltaY < 0`, and prevents the page from scrolling.
  - Done when: `npm test -- ZoomChart` passes (zoom in narrows the viewport and renders; zoom out widens it; no candles → no render); `npm test` passes; `npm run build` exits 0; demo screenshots after wheel-up and wheel-down events show wider and narrower candles.
- [x] **T14.4 Fix: hide the last-price mark when the last close is outside the plot** — Covers: F9-AC3
  - Files: src/chart/lastPriceShapes.ts, src/chart/lastPriceShapes.test.ts
  - Do: when zoomed into older candles the last close can fall outside the visible price range; its dashed line then lands outside the plot (over the time labels when below). Return no shapes when the close's y is above the plot top or below its bottom.
  - Done when: `npm test -- lastPriceShapes` passes (close above the range → no shapes; below → no shapes; inside → line, box and label as before); `npm test` passes; `npm run build` exits 0.

## Review
- **Demo:** 2026-12-06 — passed against the production build with faked Twelve Data (headless Edge, `?chart=own`, synthetic wheel events): 12 wheel-ups at x = 900 widened the candles to ~6 weeks on screen with the same red 22-Oct candle still under the marker; 40 wheel-downs showed all 500 candles (Jul 2025 – Nov 2026, "2026" at the year change). The zoomed-in shot exposed the last-price mark drifting outside the plot — fixed by T14.4. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - Zoom keeps whole-candle positions (no fractional scroll), so the anchored candle can shift by up to half a bar; it stays under the cursor, which is what F9-AC3 asks.
