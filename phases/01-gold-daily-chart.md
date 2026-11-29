# P01 · F1-B3 — Gold 1D candlestick chart
- **Milestone:** M1
- **Covers:** F1-AC3
- **Discovery:** discovery/twelve-data.md
- **Status:** Done

## Demo
1. Run `npm install` then `npm run dev` and open the printed URL.
2. In the browser devtools console run `localStorage.setItem("mytrade.apiKey", "<your free Twelve Data key>")` and reload.
3. Expect XAU/USD daily candles filling the page, oldest on the left; mouse wheel zooms, drag pans; the last candle matches the latest XAU/USD daily bar on twelvedata.com.

## Tasks
- [x] **T01.1 Project skeleton and candle parsing** — Covers: TECH-SPEC Stack + Testing, F1-AC3
  - Files: package.json (new), package-lock.json (new), tsconfig.json (new), .gitignore (new), index.html (new), src/main.ts (new), src/candles/Candle.ts (new), src/candles/TimeSeriesResponse.ts (new), src/candles/toUtcSeconds.ts (new), src/candles/toUtcSeconds.test.ts (new), src/candles/parseTimeSeries.ts (new), src/candles/parseTimeSeries.test.ts (new)
  - Do: exact pinned dev dependencies (typescript 7.0.2, vite 8.4.0, vitest 5.1.2) and lightweight-charts 5.3.0; scripts `dev`, `build` (`tsc --noEmit && vite build`), `test` (`vitest run`). `toUtcSeconds` turns `YYYY-MM-DD` or `YYYY-MM-DD HH:mm:ss` (UTC) into Unix seconds. `parseTimeSeries` maps a `status: "ok"` body's `values` to `Candle` (numbers, order kept); a `status: "error"` body throws an Error with the provider message.
  - Done when: `npm test` passes `toUtcSeconds` (date-only and date-time cases) and `parseTimeSeries` (string→number, oldest-first order kept, error body throws); `npm run build` exits 0.
- [x] **T01.2 Fetch XAU/USD candles** — Covers: F1-AC3
  - Files: src/candles/IHttpGet.ts (new), src/candles/HttpGet.ts (new), src/candles/HttpGet.test.ts (new), src/candles/IFetchCandles.ts (new), src/candles/FetchCandles.ts (new), src/candles/FetchCandles.test.ts (new)
  - Do: `HttpGet` takes an injected `fetch` and returns the parsed JSON body (any HTTP status — the body carries the error). `FetchCandles` depends on `IHttpGet`, builds the discovery recipe URL (XAU/USD, 1day, outputsize 500, order asc, timezone UTC, key URL-encoded) and returns `parseTimeSeries(body)`.
  - Done when: `npm test` passes `HttpGet` (returns JSON for 200 and for 401 bodies) and `FetchCandles` (exact URL parameters, encoded key, candles returned).
- [x] **T01.3 Draw the chart on page load** — Covers: F1-AC3
  - Files: src/settings/IReadApiKey.ts (new), src/settings/ReadApiKey.ts (new), src/settings/ReadApiKey.test.ts (new), src/chart/PriceChart.ts (new), src/chart/createPriceChart.ts (new), src/chart/createPriceChart.test.ts (new), src/chart/IDrawCandles.ts (new), src/chart/DrawCandles.ts (new), src/chart/DrawCandles.test.ts (new), src/IShowChart.ts (new), src/ShowChart.ts (new), src/ShowChart.test.ts (new), src/main.ts, index.html
  - Do: `ReadApiKey` reads `mytrade.apiKey` from an injected storage (empty/missing → `null`). `createPriceChart` takes an injected `createChart` and a container, creates an auto-sized chart and a candlestick series. `DrawCandles` sets the series data. `ShowChart` reads the key, fetches candles and draws them; no key → does nothing (P02 adds the form). `main.ts` wires the real `fetch`, `localStorage` and `createChart`; `index.html` gives the chart the full viewport.
  - Done when: `npm test` passes `ReadApiKey`, `createPriceChart`, `DrawCandles`, `ShowChart` (key → fetch → draw; no key → no fetch); `npm run build` exits 0; `npm run dev` serves `/` with HTTP 200.

## Review
- **Demo:** 2026-11-29
  - Step 1 passed: `npm install` ok; `npm run dev` serves `/` and `/src/main.ts` with HTTP 200.
  - Steps 2–3 with a real Twelve Data key: `not run` (no key available to Claude); run on first use.
  - Same steps against the production build with `fetch` faked in the Twelve Data format (headless Edge): passed — 1 request with symbol=XAU/USD, interval=1day, outputsize=500, order=asc, timezone=UTC; 500 daily candles fill the page, oldest on the left.
- **Vulnerability scan:** `npm audit`: 0 vulnerabilities (lightweight-charts 5.3.0, typescript 7.0.2, vite 8.4.0, vitest 5.1.2 + transitive). Node.js runtime: not scanned.
- **Notes:**
  - On Windows run npm from `C:\sources\MyTrade` (uppercase drive); from `c:\...` Vitest loads twice and every suite fails with "Cannot read properties of undefined (reading 'config')".
  - Lightweight Charts shows its TradingView attribution logo by default; kept, as the library's license asks for attribution.
