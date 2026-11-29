# P08 · F2-B4 — Reject an invalid period
- **Milestone:** M1
- **Covers:** F2-AC4
- **Discovery:** —
- **Status:** Building

## Demo
1. Run `npm run dev` with a saved key (500 daily candles loaded).
2. Enter period 0 and click Add → expect "Period must be a whole number from 1 to 500." and no new line or list entry.
3. Enter 600 → same message; enter 20 → the SMA 20 line is added and the message disappears.

## Tasks
- [x] **T08.1 Validate the period before adding** — Covers: F2-AC4
  - Files: src/indicators/validatePeriod.ts (new), src/indicators/validatePeriod.test.ts (new), src/AddIndicator.ts, src/AddIndicator.test.ts, src/main.ts
  - Do: `validatePeriod(period, candleCount)` returns an error sentence, or `null` when the period is a whole number from 1 to the candle count; with no candles loaded it asks to load the chart first. `AddIndicator` (now with `IShowMessage`) shows the error and adds nothing; on success it clears the message.
  - Done when: `npm test` passes `validatePeriod` (0, -1, 2.5, NaN, count + 1 rejected; 1 and count accepted; no candles) and `AddIndicator` (invalid → message shown, nothing added or drawn; valid → message cleared); `npm run build` exits 0.

## Review
