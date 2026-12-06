# P13 · F9-B2 — Time axis and grid
- **Milestone:** M2
- **Covers:** F9-AC2
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key and open `/?chart=own`.
2. On 1D expect day numbers along the bottom with month names (e.g. "Nov") where a month starts, and light vertical and horizontal grid lines under the time and price labels.
3. Switch to 1h → expect hour labels (e.g. "12:00") with the day number where a new day starts.

## Tasks
- [x] **T13.1 Name the time boundary between two candles** — Covers: F9-AC2
  - Files: src/chart/timeBoundary.ts (new), src/chart/timeBoundary.test.ts (new)
  - Do: `timeBoundary(previous, current)` (UTC seconds) returns the largest calendar unit that changed between the two candles, as `{weight, text}`: year → 5, "2026"; month → 4, "Nov"; day → 3, "27"; hour divisible by 6 → 2, "06:00"; other hour → 1, "13:00". All in UTC.
  - Done when: `npm test -- timeBoundary` passes (year, month, day, 6-hour and plain hour cases; a week candle crossing a month gives the month).
- [x] **T13.2 Pick time labels that fit** — Covers: F9-AC2
  - Files: src/chart/TimeTick.ts (new), src/chart/timeTicks.ts (new), src/chart/timeTicks.test.ts (new), src/chart/chartLayout.ts
  - Do: `TimeTick` = `{x, text}`. `timeTicks(candles, viewport, plot)` takes each visible candle after the first candle of the data with its `timeBoundary`, keeps the highest weights first (newest first within a weight) while each label is at least `chartLayout.timeLabelGap` (80 px) from those already kept, and returns them left to right at `indexToX`.
  - Done when: `npm test -- timeTicks` passes (daily candles over three months → month names at month starts plus day numbers, none closer than 80 px; hourly candles over three days → day numbers at midnight plus hours; returned in x order).
- [x] **T13.3 Draw the time axis and grid lines** — Covers: F9-AC2
  - Files: src/chart/timeAxisShapes.ts (new), src/chart/timeAxisShapes.test.ts (new), src/chart/priceAxisShapes.ts, src/chart/priceAxisShapes.test.ts, src/chart/chartShapes.ts, src/chart/chartShapes.test.ts, src/chart/chartLayout.ts, src/chart/chartColors.ts
  - Do: `chartLayout.timeAxisHeight` = 28 and `chartColors.grid` = `#eeeeee`. `timeAxisShapes(ticks, plot)`: a bottom border line, a vertical grid line through the plot at each tick and its label centred under it. `priceAxisShapes` adds a horizontal grid line across the plot at each price label. `chartShapes` shrinks the plot by the time axis and orders shapes grid/axes → candles → last price, so candles sit on top of the grid.
  - Done when: `npm test -- timeAxisShapes priceAxisShapes chartShapes` passes (label centred under its grid line in the axis strip; grid lines span the plot; plot height = canvas height − 28; grid drawn before candles); `npm test` passes; `npm run build` exits 0; demo screenshots on 1D and 1h show the labels and grid.

## Review
- **Demo:** 2026-12-06 — passed against the production build with faked Twelve Data (headless Edge, `?chart=own`): 1D shows day numbers (12, 22, …) with "Aug", "Sep", "Oct", "Nov" at month starts and light grid lines under the candles; switching to 1h shows the day number at each midnight with "12:00" between. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - The newest day label can sit right at the price-axis edge; fine for now, revisit only if it ever overlaps.
