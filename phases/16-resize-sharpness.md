# P16 · F9-B5 — Resize and sharpness
- **Milestone:** M2
- **Covers:** F9-AC5
- **Discovery:** —
- **Status:** Building

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. Expect the chart to fill the whole area under the toolbar.
3. Make the window narrower → the chart redraws to the new width with the newest candle still at the right edge.
4. On a high-resolution screen (or browser zoom 200 %) → text and lines stay sharp: the canvas has twice as many pixels as its on-screen size.

## Tasks
- [x] **T16.1 Resize the canvas for its size and pixel ratio** — Covers: F9-AC5
  - Files: src/chart/ResizeChart.ts (new), src/chart/IResizeChart.ts (new), src/chart/ResizeChart.test.ts (new)
  - Do: `ResizeChart(canvas, context, size, view, renderChart).execute(width, height, pixelRatio)`: sets the canvas's pixel size to `round(width × ratio)` × `round(height × ratio)` and its CSS size to `width` × `height` px, scales the drawing context by the ratio (`setTransform`), stores `width`/`height` in the shared `size` object (CSS pixels, which every chart class already uses as its "canvas" size), re-fits the viewport to the new plot width with `panViewport(viewport, count, plotWidth, 0)` (keeps the newest visible candle and spacing), then renders.
  - Done when: `npm test -- ResizeChart` passes (ratio 2 → canvas 2× pixels, CSS size unchanged, transform scale 2; size updated; a wider plot shows more candles with the same right edge; renders once).
- [x] **T16.2 Follow the chart area's size** — Covers: F9-AC5
  - Files: src/main.ts, index.html
  - Do: `main.ts` (`?chart=own`): a shared `size` object replaces the canvas in `RenderChart`, `DrawChartCandles`, `ZoomChart` and `PanChart`; a `ResizeObserver` on `#chart` calls `ResizeChart` with the content size and `devicePixelRatio` (this also does the first sizing). `index.html`: `#chart` gets `position: relative; overflow: hidden` and the canvas `position: absolute; left: 0; top: 0`, so the canvas never changes the layout it measures.
  - Done when: `npm test` passes; `npm run build` exits 0; demo screenshots show the chart filling the area, redrawn after `#chart` is narrowed to 700 px, and at device scale 2 a canvas with twice the CSS pixels.

## Review
