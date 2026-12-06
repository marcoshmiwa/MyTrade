# P12 · F9-B1 — Candles and price axis
- **Milestone:** M2
- **Covers:** F9-AC1
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. Expect XAU/USD daily candles in green and red, the newest at the right edge, and a price axis on the right whose labels cover the visible highs and lows.
3. Expect the last close as a coloured label on the axis with a dashed line across the chart, and no TradingView logo.
4. Open `/` without `?chart=own` → the current chart still works.

## Tasks
- [x] **T12.1 Horizontal maths: which candles are visible and where** — Covers: F9-AC1
  - Files: src/chart/Viewport.ts (new), src/chart/PlotArea.ts (new), src/chart/chartLayout.ts (new), src/chart/initialViewport.ts (new), src/chart/initialViewport.test.ts (new), src/chart/indexToX.ts (new), src/chart/indexToX.test.ts (new)
  - Do: `Viewport` = `{from, to, barSpacing}` (`to` exclusive); `PlotArea` = `{left, top, width, height}`; `chartLayout` = `{priceAxisWidth: 70, barSpacing: 8}`; `initialViewport(candleCount, plotWidth)` shows the newest `min(count, floor(plotWidth / barSpacing))` candles; `indexToX(index, viewport, plot)` = candle centre x, the newest half a bar from the right edge.
  - Done when: `npm test -- initialViewport indexToX` passes (500 candles at width 800 → indices 400–499; 20 candles → all; 0 candles → empty; newest x = plot right − 4; each step back 8 px left).
- [x] **T12.2 Vertical maths: price range, price to y, axis ticks** — Covers: F9-AC1
  - Files: src/chart/PriceRange.ts (new), src/chart/visiblePriceRange.ts (new), src/chart/visiblePriceRange.test.ts (new), src/chart/priceToY.ts (new), src/chart/priceToY.test.ts (new), src/chart/niceTicks.ts (new), src/chart/niceTicks.test.ts (new)
  - Do: `visiblePriceRange(candles, from, to)` = lowest low and highest high of the visible candles, padded by 10 % of the span (±1 when flat); `priceToY(price, range, plot)` maps `max` to the plot top and `min` to its bottom; `niceTicks(min, max, maxCount)` = multiples of a round step (1, 2, 2.5 or 5 × 10ⁿ) inside `[min, max]`.
  - Done when: `npm test -- visiblePriceRange priceToY niceTicks` passes (candles outside the range ignored; padding; flat range; max → top, min → bottom, middle → centre; 2637–2872 with at most 10 ticks → multiples of 25, reaching within one step of both ends).
- [x] **T12.3 Shapes: candles, price axis, last price** — Covers: F9-AC1
  - Files: src/chart/Shape.ts (new), src/chart/candleShapes.ts (new), src/chart/candleShapes.test.ts (new), src/chart/priceAxisShapes.ts (new), src/chart/priceAxisShapes.test.ts (new), src/chart/lastPriceShapes.ts (new), src/chart/lastPriceShapes.test.ts (new), src/chart/chartShapes.ts (new), src/chart/chartShapes.test.ts (new)
  - Do:
    - `Shape` = `rect {x, y, width, height, fill}` | `line {x1, y1, x2, y2, color, width, dashed}` | `text {x, y, text, color, align}`.
    - `candleShapes`: per visible candle a wick line high→low and a body 70 % of the bar wide (at least 1 px tall); green `#26a69a` when close ≥ open, else red `#ef5350`.
    - `priceAxisShapes`: border line at the plot's right edge and one 2-decimal label per `niceTicks` value (about one per 40 px).
    - `lastPriceShapes`: dashed line across the plot at the last close and a label on the axis in the last candle's colour with the close in white.
    - `chartShapes(candles, viewport, size)`: plot = size minus the price axis, range from `visiblePriceRange`, then all of the above; no candles → no shapes.
  - Done when: `npm test -- candleShapes priceAxisShapes lastPriceShapes chartShapes` passes (colours; wick/body positions; labels like "2650.00" within one step of the visible low and high; last-price label text, y and colour; newest body ends within one bar of the plot's right edge; no candles → no shapes).
- [x] **T12.4 Paint shapes on the canvas** — Covers: F9-AC1
  - Files: src/chart/PaintShapes.ts (new), src/chart/IPaintShapes.ts (new), src/chart/PaintShapes.test.ts (new)
  - Do: `PaintShapes(context)` (injected subset of `CanvasRenderingContext2D`); `execute(shapes, width, height)` clears, then fills rects, strokes lines (dashed when asked) and writes text in 12px system-ui, vertically centred.
  - Done when: `npm test -- PaintShapes` passes with a fake context recording calls (clear first; rect → `fillRect` with its colour; dashed line sets then resets the dash; text → `fillText` with its alignment).
- [x] **T12.5 Show it behind `?chart=own`** — Covers: F9-AC1
  - Files: src/chart/DrawChartCandles.ts (new), src/chart/DrawChartCandles.test.ts (new), src/main.ts, index.html
  - Do: `DrawChartCandles(canvas, paintShapes)` implements `IDrawCandles`: `initialViewport` for the canvas width minus the axis, then paints `chartShapes`. `main.ts`: with `?chart=own`, add a canvas sized to `#chart` and wire `DrawChartCandles` plus a do-nothing `IDrawIndicators` (indicators arrive in P17); otherwise wire as today. `index.html`: `#chart canvas { display: block }`.
  - Done when: `npm test -- DrawChartCandles` passes (paints the shapes for the newest candles at the canvas size); `npm test` passes; `npm run build` exits 0; the demo screenshot of `?chart=own` shows candles, axis and last-price label with no TradingView logo.

## Review
- **Demo:** 2026-12-06 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): `?chart=own` shows daily candles in green and red drawn by MyTrade's own code, newest at the right edge, a price axis 2640–2880 covering the visible lows and highs, the last close 2856.04 as a red label with a dashed line, and no TradingView logo; `/` without the switch still shows the lightweight-charts chart. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - Plan amendment in T12.3: colours live in their own data file `src/chart/chartColors.ts` so candles and the last-price label share them.
  - The canvas is sized once at start-up; in headless Edge it came out shorter than the chart area (the window is resized after load). P16 (resize) redraws on size changes.
