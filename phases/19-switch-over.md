# P19 · F9-B8 — Switch over and remove TradingView
- **Milestone:** M2
- **Covers:** F9-AC8
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key and open `/` (no `?chart=own`).
2. Expect MyTrade's own chart (no TradingView logo anywhere).
3. Run the M1 demos P01–P11 (key form, errors, timeframes, SMA/EMA add/remove, invalid period, recalculation, RSI add/remove) → all behave as in M1.
4. `npm ls lightweight-charts` lists nothing and the built files contain no "lightweight-charts" or "tradingview".

## Tasks
- [x] **T19.1 Make the own engine the only chart** — Covers: F9-AC8
  - Files: src/main.ts
  - Do: remove the `?chart=own` switch and the lightweight-charts branch; `main.ts` always creates the canvas and wires `DrawChartCandles`, `DrawChartIndicators`, `ResizeChart`, `ZoomChart` and `PanChart` as today's own branch does.
  - Done when: `npm test` passes; `npm run build` exits 0; the demo screenshot of `/` shows the own chart with no TradingView logo.
- [x] **T19.2 Remove lightweight-charts and its drawers** — Covers: F9-AC8
  - Files: package.json, package-lock.json, src/chart/DrawCandles.ts, src/chart/DrawCandles.test.ts, src/chart/DrawIndicators.ts, src/chart/DrawIndicators.test.ts, src/chart/PriceChart.ts, src/chart/createPriceChart.ts, src/chart/createPriceChart.test.ts, src/chart/toLineData.ts, src/chart/toLineData.test.ts, TECH-SPEC.md
  - Do: delete the listed lightweight-charts files (all unused after T19.1); `npm uninstall lightweight-charts`; TECH-SPEC `## Stack` drops the "stays in package.json until M2" note and `## Testing` keeps only the canvas fakes.
  - Done when: `npm ls lightweight-charts` prints `(empty)`; `grep -rli "lightweight\|tradingview" src dist` finds nothing after `npm run build`; `npm test` passes; `npm audit` reports 0 vulnerabilities.

## Review
- **Demo:** 2026-12-06 — passed against the production build with faked Twelve Data (headless Edge, plain `/`): MyTrade's own chart with no TradingView logo; the M1 demo scenarios P01–P11 were replayed on the new engine and all behaved as in M1 (key form without a key and no request; key saved trimmed; "Invalid API key" with the form; network and rate-limit messages keeping the candles; 1D → 1h → 1W → 4h requests with hour labels on 1h; SMA 20 / EMA 50 added, EMA defaulting to 50, SMA removed leaving EMA; periods 0, 600 and 2.5 rejected with "Period must be a whole number from 1 to 500."; SMA recalculated on 1h; RSI 14 panel added and removed). `npm ls lightweight-charts` → `(empty)`; no "lightweight" or "tradingview" in `src` or `dist`. Live-key run: `not run`.
- **Vulnerability scan:** `npm audit`: 0 vulnerabilities (2026-12-06, after removing lightweight-charts).
- **Notes:**
  - The harness's commit helper used `git add` on deleted paths, which fails; T19.2 was committed with `git add -A` instead.
  - Convention sweep over `src/chart/`: every file has one function or class with one method and its test; `PaintShapes.ts` also exports the data-only `PaintContext` type (exempt).
