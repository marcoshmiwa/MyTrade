# P10 · F3-B1 — Add RSI panel
- **Milestone:** M1
- **Covers:** F3-AC1
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key.
2. Pick RSI → the period field changes to 14; click Add.
3. Expect a separate panel under the price chart with a line labelled "RSI 14", a fixed 0–100 scale and dashed guide lines at 30 and 70; the list shows "RSI 14 ✕".

## Tasks
- [x] **T10.1 Calculate RSI** — Covers: F3-AC1
  - Files: src/indicators/calculateRsi.ts (new), src/indicators/calculateRsi.test.ts (new), src/indicators/rsiFromAverages.ts (new), src/indicators/rsiFromAverages.test.ts (new)
  - Do: Wilder's RSI: `null` for the first `period` closes; at index `period` the average gain/loss of the first `period` changes; then `avg = (prev·(period−1) + current)/period`; `RSI = 100 − 100/(1 + avgGain/avgLoss)`, and 100 when the average loss is 0.
  - Done when: `npm test` passes `calculateRsi` (first 14 of RSI(14) null; values match a reference computed independently in Python to 1e-6; all values within 0–100; only gains → 100; fewer closes than period + 1 → all null).
- [x] **T10.2 Draw RSI in its own panel** — Covers: F3-AC1
  - Files: src/indicators/IndicatorKind.ts, src/indicators/defaultPeriods.ts, src/indicators/indicatorLayouts.ts (new), src/chart/DrawIndicators.ts, src/chart/DrawIndicators.test.ts, src/main.ts, index.html
  - Do: `IndicatorKind` adds `"rsi"` (default period 14). `indicatorLayouts` is a data map per kind: pane (0 = price, 1 = below), optional fixed range and guide-line prices — SMA/EMA on pane 0; RSI on pane 1 with range 0–100 and guides 30/70. `DrawIndicators` adds each line to its kind's pane, fixes the scale when a range is set, and draws dashed guide lines. `index.html` adds the RSI option; `main.ts` registers `calculateRsi`.
  - Done when: `npm test` passes `DrawIndicators` (RSI on pane 1 with 0–100 autoscale and price lines at 30 and 70; SMA stays on pane 0 without guides); `npm run build` exits 0.
- [x] **T10.3 Fix: show the fixed 0–100 range without extra padding** — Covers: F3-AC1
  - Files: src/chart/DrawIndicators.ts, src/chart/DrawIndicators.test.ts
  - Do: for layouts with a fixed range, set the series' price scale margins to 5 % top and bottom (default 20 %/10 % made the RSI axis run to 120).
  - Done when: `npm test` passes `DrawIndicators` (fixed-range series gets scale margins 0.05/0.05; price-pane series untouched); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): picking RSI set the period to 14; Add drew "RSI 14" in a panel under the price chart with dashed guides at 30 and 70 and the list shows "RSI 14 ✕". First run's axis ran to 120 (default scale margins) — fixed by T10.3, now 0–100. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - Plan amendment in T10.1: the RSI formula moved to its own `rsiFromAverages.ts` (no private helpers).
