# P08 · F2-B4 — Reject an invalid period
- **Milestone:** M1
- **Covers:** F2-AC4
- **Discovery:** —
- **Status:** Done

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
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): periods 0, 600 and 2.5 each showed "Period must be a whole number from 1 to 500." with no line or list entry; then 20 added the SMA 20 line and hid the message. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:** none.
