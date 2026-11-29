# P06 · F2-B2 — Add EMA
- **Milestone:** M1
- **Covers:** F2-AC2
- **Discovery:** —
- **Status:** Building

## Demo
1. Run `npm run dev` with a saved key; add SMA 20.
2. Pick EMA in the indicator picker → the period field changes to 50; click Add.
3. Expect a second line in another colour labelled "EMA 50", starting at the 50th candle, alongside SMA 20.

## Tasks
- [x] **T06.1 Calculate EMA** — Covers: F2-AC2
  - Files: src/indicators/calculateEma.ts (new), src/indicators/calculateEma.test.ts (new)
  - Do: `calculateEma(closes, period)` returns `null` for the first `period - 1` closes, the SMA of the first `period` closes at index `period - 1`, then `prev + α·(close − prev)` with `α = 2/(period+1)`.
  - Done when: `npm test` passes `calculateEma` (first 49 of EMA(50) null; values match a reference computed independently in Python to 1e-6; fewer closes than the period → all null).
- [ ] **T06.2 Offer EMA in the toolbar** — Covers: F2-AC2
  - Files: src/indicators/IndicatorKind.ts, src/indicators/defaultPeriods.ts (new), src/main.ts, index.html
  - Do: `IndicatorKind` adds `"ema"`; `defaultPeriods` maps SMA → 20, EMA → 50. `index.html` adds the EMA option; `main.ts` registers `calculateEma` and sets the period field to the kind's default when the kind changes.
  - Done when: `npm test` passes; `npm run build` exits 0 (the `Record<IndicatorKind, …>` maps fail to compile if a kind is missing).

## Review
