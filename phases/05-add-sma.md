# P05 · F2-B1 — Add SMA
- **Milestone:** M1
- **Covers:** F2-AC1
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key; the toolbar shows an indicator picker (SMA), a period field (20) and an Add button.
2. Click Add → a line labelled "SMA 20" is drawn over the candles, starting at the 20th candle.

## Tasks
- [x] **T05.1 Calculate SMA** — Covers: F2-AC1
  - Files: src/indicators/calculateSma.ts (new), src/indicators/calculateSma.test.ts (new)
  - Do: `calculateSma(closes, period)` returns one value per close: `null` for the first `period - 1`, then the mean of the last `period` closes.
  - Done when: `npm test` passes `calculateSma` (first 19 of SMA(20) are null; values match a reference computed independently in Python to 1e-6; closes 1..30 give 10.5 at index 19 and 20.5 at index 29).
- [x] **T05.2 Draw indicators on the chart** — Covers: F2-AC1
  - Files: src/indicators/IndicatorKind.ts (new), src/indicators/Indicator.ts (new), src/indicators/Calculate.ts (new), src/indicators/indicatorLabel.ts (new), src/indicators/indicatorLabel.test.ts (new), src/chart/toLineData.ts (new), src/chart/toLineData.test.ts (new), src/chart/IDrawIndicators.ts (new), src/chart/DrawIndicators.ts (new), src/chart/DrawIndicators.test.ts (new)
  - Do: `Indicator` is `{ id, kind, period }`; `Calculate` is the calculator function type. `indicatorLabel` gives "SMA 20". `toLineData` pairs candle times with values, skipping nulls. `DrawIndicators` takes the chart and a calculator per kind; each run removes the series it drew before and adds one line series per indicator (title = label, colour from a short fixed palette) with its calculated data.
  - Done when: `npm test` passes `indicatorLabel`, `toLineData` (nulls skipped, times kept) and `DrawIndicators` (one line per indicator with label and data; a second run removes the first run's series).
- [x] **T05.3 Add an indicator from the toolbar** — Covers: F2-AC1
  - Files: src/ChartState.ts (new), src/IAddIndicator.ts (new), src/AddIndicator.ts (new), src/AddIndicator.test.ts (new), src/ShowChart.ts, src/ShowChart.test.ts, src/main.ts, index.html
  - Do: `ChartState` holds the loaded candles, the active indicators and the next id. `ShowChart` stores the loaded candles in the state. `AddIndicator` appends `{ id, kind, period }` and redraws all indicators on the current candles. `index.html` adds the indicator form (kind select with SMA, period input default 20, Add); `main.ts` wires it.
  - Done when: `npm test` passes `AddIndicator` (indicator appended with a new id; draw called with current candles and all indicators) and `ShowChart` (loaded candles stored in state); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): toolbar shows Indicator [SMA] [20] [Add]; Add draws a blue line labelled "SMA 20" on the price scale, following the candles from the 20th candle. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:** none.
