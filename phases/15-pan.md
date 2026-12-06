# P15 · F9-B4 — Pan
- **Milestone:** M2
- **Covers:** F9-AC4
- **Discovery:** —
- **Status:** Building

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. Drag the chart to the right → older candles come into view and the newest leave on the right.
3. Keep dragging right → it stops with the first candle at the left edge; dragging left stops with the newest candle at the right edge.

## Tasks
- [x] **T15.1 Pan maths** — Covers: F9-AC4
  - Files: src/chart/panViewport.ts (new), src/chart/panViewport.test.ts (new)
  - Do: `panViewport(viewport, candleCount, plotWidth, shiftBars)`: moves the window `shiftBars` candles into the past (negative = towards the newest), keeping the bar spacing; `to` stays within `[min(count, visible), count]` where `visible = floor(plotWidth / barSpacing)`, and `from = max(0, to − visible)`.
  - Done when: `npm test -- panViewport` passes (shift 50 → 50 candles older; shift past the start → first candle at the left edge (`from` 0); shift past the end → newest at the right edge (`to` = count); spacing unchanged).
- [ ] **T15.2 Pan by dragging** — Covers: F9-AC4
  - Files: src/chart/PanChart.ts (new), src/chart/IPanChart.ts (new), src/chart/PanChart.test.ts (new), src/main.ts
  - Do: `PanChart(canvas, view, renderChart).execute(startViewport, deltaX)`: shifts `startViewport` by `round(deltaX / barSpacing)` candles with `panViewport` over the plot width (canvas minus the price axis), then renders; does nothing without candles. `main.ts`: `pointerdown` on the canvas remembers the pointer's `clientX` and the current viewport; `pointermove` on the window, while a drag is active, calls `PanChart` with the distance moved; `pointerup` on the window ends the drag.
  - Done when: `npm test -- PanChart` passes (dragging right by 400 px at 8 px bars shows candles 50 older and renders; dragging left at the newest changes nothing; no candles → no render); `npm test` passes; `npm run build` exits 0; demo screenshots after synthetic drags show older candles and the stop at the first candle.

## Review
