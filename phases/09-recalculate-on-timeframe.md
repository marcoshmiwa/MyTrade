# P09 · F2-B5 — Recalculate indicators on timeframe change
- **Milestone:** M1
- **Covers:** F2-AC5
- **Discovery:** —
- **Status:** Building

## Demo
1. Run `npm run dev` with a saved key; add SMA 20 on 1D.
2. Switch the timeframe to 1h → the SMA 20 line is redrawn on the hourly candles (it hugs the hourly price, starting at the 20th hourly candle).

## Tasks
- [x] **T09.1 Redraw indicators after loading candles** — Covers: F2-AC5
  - Files: src/ShowChart.ts, src/ShowChart.test.ts, src/main.ts
  - Do: `ShowChart` (now with `IDrawIndicators`) redraws the active indicators on the newly loaded candles right after drawing them; nothing is redrawn when loading fails. `main.ts` passes the shared `DrawIndicators`.
  - Done when: `npm test` passes `ShowChart` (after a load, indicators drawn with the new candles and the state's indicators; on failure, not drawn); `npm run build` exits 0.

## Review
