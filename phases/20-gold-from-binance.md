# P20 · F10-B1, F10-B2 — Load gold from Binance without a key
- **Milestone:** M3
- **Covers:** F10-AC1, F10-AC2, F10-AC3
- **Discovery:** discovery/binance-klines.md
- **Status:** Done

## Demo
1. Run `npm run dev` and open the app in a fresh browser (no saved key).
2. Expect real gold candles straight away — no key form — with "Gold · PAXG/USDT (Binance)" in the toolbar and the last candle matching Binance's latest 1D candle.
3. Pick 1h, 4h and 1W → each reloads with that timeframe from Binance.
4. Load while offline → "Network error: could not reach Binance. Check your connection." and the previous candles stay.

## Tasks
- [x] **T20.1 Read Binance klines into candles** — Covers: F10-AC1, F10-AC3
  - Files: src/candles/KlinesResponse.ts (new), src/candles/parseKlines.ts (new), src/candles/parseKlines.test.ts (new), src/candles/binanceIntervals.ts (new)
  - Do: implements the discovery recipe. `KlinesResponse` = rows (arrays) or `{code, msg}`. `parseKlines(body)`: rows → candles with `time = openTime / 1000` and numeric open/high/low/close, oldest first as given; an error body → `CandleLoadError("rate-limit", msg)` for code −1003, otherwise `CandleLoadError("provider", msg)`. `binanceIntervals` maps `1h → 1h`, `4h → 4h`, `1day → 1d`, `1week → 1w`.
  - Done when: `npm test -- parseKlines` passes (rows from the discovery → candles with UTC-second times and numbers; −1003 → rate-limit; −1121 "Invalid symbol." → provider with that message).
- [x] **T20.2 Fetch gold from Binance and drop the key flow** — Covers: F10-AC1, F10-AC2, F10-AC3
  - Files: src/candles/IFetchCandles.ts, src/candles/FetchCandles.ts, src/candles/FetchCandles.test.ts, src/candles/CandleLoadError.ts, src/ShowChart.ts, src/ShowChart.test.ts, src/ui/describeLoadError.ts, src/ui/describeLoadError.test.ts, src/main.ts, index.html, src/candles/TimeSeriesResponse.ts, src/candles/parseTimeSeries.ts, src/candles/parseTimeSeries.test.ts, src/candles/toUtcSeconds.ts, src/candles/toUtcSeconds.test.ts
  - Do: `IFetchCandles.execute(timeframe)` (no key). `FetchCandles` requests `https://data-api.binance.vision/api/v3/klines?symbol=PAXGUSDT&interval=<binanceIntervals>&limit=500` and returns `parseKlines(body)`. `ShowChart(fetchCandles, drawCandles, showMessage, state, drawIndicators)` no longer reads a key or toggles a form: fetch → store and draw candles and indicators → clear the message; on error → message, chart unchanged. `CandleLoadError` drops the `invalid-key` reason. `describeLoadError`: "Binance rate limit reached. Try again in a minute.", "Network error: could not reach Binance. Check your connection.", "Binance error: <msg>". `main.ts` stops wiring the key classes; `index.html` drops the key form and shows "Gold · PAXG/USDT (Binance)". *Plan amendment:* the Twelve Data parsing files (`TimeSeriesResponse`, `parseTimeSeries`, `toUtcSeconds` and their tests) are deleted here instead of in T20.3, because `parseTimeSeries` uses the `invalid-key` reason this task removes and would break the build.
  - Done when: `npm test -- FetchCandles ShowChart describeLoadError` passes (URL per timeframe with no key; candles drawn and message cleared on success; error → message and nothing drawn); `npm test` passes; `npm run build` exits 0.
- [x] **T20.3 Remove the unused key and Twelve Data code** — Covers: F10-AC1
  - Files: src/settings/IReadApiKey.ts, src/settings/ISaveApiKey.ts, src/settings/ReadApiKey.ts, src/settings/ReadApiKey.test.ts, src/settings/SaveApiKey.ts, src/settings/SaveApiKey.test.ts, src/ISubmitApiKey.ts, src/SubmitApiKey.ts, src/SubmitApiKey.test.ts, src/ui/IToggleKeyForm.ts, src/ui/ToggleKeyForm.ts, src/ui/ToggleKeyForm.test.ts
  - Do: delete the listed files (unused after T20.2).
  - Done when: `grep -rn "apiKey\|twelvedata\|ToggleKeyForm" src` finds nothing; `npm test` passes; `npm run build` exits 0; a live headless run against the real Binance API shows real gold candles.

## Review
- **Demo:** 2026-12-06 — **live**, against the real Binance API in headless Edge with a fresh profile and no key: the app opened straight onto real gold candles (1D, Jul–Dec 2026, last close 3761.88 USDT) with "Gold · PAXG/USDT (Binance)" in the toolbar, no key form and no message; switching to 1h loaded real hourly candles (last 3762.21). With `fetch` faked in Binance's format, an offline reload to 4h showed "Network error: could not reach Binance. Check your connection." and kept the previous candles. First live-data run of the app — the chart engine draws real prices correctly.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - Plan amendment in T20.2: the Twelve Data parsing files were deleted in T20.2 instead of T20.3, because `parseTimeSeries` used the removed `invalid-key` reason and broke the build.
  - `ShowChart` dropped from 7 dependencies to 5 (the M1 retro's concern).
  - The "Â·" in the harness screenshots comes from the harness rewriting `index.html` with Windows PowerShell's default encoding; the dev server sends correct UTF-8 and the page declares it.
