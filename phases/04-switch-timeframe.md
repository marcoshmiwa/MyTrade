# P04 · F1-B4 — Switch timeframe
- **Milestone:** M1
- **Covers:** F1-AC4
- **Discovery:** discovery/twelve-data.md
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key; the toolbar shows a timeframe selector set to 1D.
2. Choose 4h → expect one request with `interval=4h` and 4-hour candles replacing the daily ones (time axis shows hours).
3. Choose 1h and 1W → the chart reloads each time with that timeframe.

## Tasks
- [x] **T04.1 Load candles for the chosen timeframe** — Covers: F1-AC4
  - Files: src/candles/Timeframe.ts (new), src/candles/IFetchCandles.ts, src/candles/FetchCandles.ts, src/candles/FetchCandles.test.ts, src/IShowChart.ts, src/ShowChart.ts, src/ShowChart.test.ts, src/ISubmitApiKey.ts, src/SubmitApiKey.ts, src/SubmitApiKey.test.ts, src/main.ts, index.html
  - Do: `Timeframe` is `"1h" | "4h" | "1day" | "1week"` (Twelve Data interval names). `FetchCandles` takes the timeframe and sends it as `interval`. `ShowChart` and `SubmitApiKey` take the timeframe and pass it on. `index.html` adds a toolbar with a `<select>` (1h, 4h, 1D, 1W; 1D selected); `main.ts` loads with the selected value on start, on change, and on key submit.
  - Done when: `npm test` passes `FetchCandles` (interval = given timeframe for 1h and 1week), `ShowChart` (timeframe passed to fetch) and `SubmitApiKey` (timeframe passed to show); `npm run build` exits 0.
- [x] **T04.2 Fix: show time of day on the time axis** — Covers: F1-AC4
  - Files: src/chart/createPriceChart.ts, src/chart/createPriceChart.test.ts
  - Do: create the chart with `timeScale.timeVisible: true` so intraday candles show hours on the axis and crosshair (daily/weekly are unaffected).
  - Done when: `npm test` passes `createPriceChart` (options include `timeScale.timeVisible: true`); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): toolbar shows the selector at 1D; switching 1h → 1W → 4h made one request each with that `interval` and replaced the candles; on 1h, zooming in with the mouse wheel shows hour labels (12:00) — first run showed date-only labels, fixed by T04.2. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:**
  - Lightweight Charts hides time of day by default (`timeScale.timeVisible: false`); intraday timeframes need it on.
