# Technical Spec

## Policies
- Project type: Open source (Apache-2.0) · CVE policy: zero unpatched critical/high

## Stack
- Runtime (tooling only): Node.js 26 LTS (26.13.1) — runs build and tests; the app itself has no server; CVE status: not scanned (runtime, not covered by npm audit)
- Language: TypeScript 7.0.2 — type safety for price math; CVE status: npm audit 0 findings (2026-11-29)
- Build: Vite 8.4.0 — dev server and static build, output hostable as plain files; CVE status: npm audit 0 findings (2026-11-29)
- Chart: MyTrade's own engine on the browser's built-in Canvas 2D API — the user wants charts drawn by MyTrade's own code; no dependency, so nothing to scan. lightweight-charts 5.3.0 stays in `package.json` only until M2 replaces every use of it, then it is removed
- Tests: Vitest 5.1.2 — native to Vite, no extra config; CVE status: npm audit 0 findings (2026-11-29)
- UI: plain DOM, no framework
- Rejected: React/Vue — M1 UI is one chart and one toolbar
- Rejected: Electron/Tauri/React Native — M1 is web; mobile browsers work; installable apps are M5
- Rejected: backend server — no M1 feature needs one; each user brings their own Twelve Data key
- Rejected: `technicalindicators` npm — unmaintained; SMA/EMA/RSI are a few lines each
- Rejected: Chart.js/ECharts — not built for financial charts
- Rejected: lightweight-charts — the user does not want TradingView's implementation to draw the chart
- Rejected: SVG — one element per candle gets slow while zooming and panning; Canvas redraws a few hundred candles per frame easily
- Rejected: WebGL — far more code than a few hundred candles need
- Rejected: D3 — a dependency, and the drawing would still be ours to write

## Conventions
- SOLID: all five principles; dependencies injected through constructors as abstractions
- One method per file: one class, one method, no private helpers (helpers are their own classes or functions)
- Naming: actions with dependencies are classes with one `execute()` and an interface — `FetchCandles.ts` → `FetchCandles.execute()`, `IFetchCandles.ts`; pure functions take the file's name — `calculateSma.ts` → `export function calculateSma`
- Exempt: data-only types (`Candle`, `Timeframe`); test files (`calculateSma.test.ts`, many tests)
- Patterns: the chart is a list of plain shapes (rect, line, text) built by pure functions and painted by one canvas class (`PaintShapes`) — keeps all chart logic testable without a canvas
- Rules:
  - Code in `candles/`, `indicators/`, `settings/` and the chart maths (visible range, scales, ticks, pane layout) never touches the DOM or the canvas; only the chart's draw classes do, through an injected drawing context
  - Candle time is UTC seconds; candles sit at evenly spaced x positions by index, so nights and weekends leave no gaps
  - The API key lives only in browser storage, never in the repo
  - `main.ts` is the only place that creates classes and wires them
  - Pure functions are imported directly; anything doing I/O (fetch, storage, chart, DOM) is injected through an interface

## Structure
```
index.html
package.json
src/
  main.ts            composition root
  candles/           Candle type, FetchCandles (Twelve Data)
  indicators/        calculateSma.ts, calculateEma.ts, calculateRsi.ts
  chart/             own chart engine: pure maths (range, scales, ticks, panes) and Canvas 2D draw classes
  settings/          API key storage
discovery/
phases/
```
Tests sit next to their source as `*.test.ts`.

## Testing
- Framework: Vitest · Fakes: HTTP (injected `IHttpGet` / `fetch`), browser storage (plain object with `getItem`/`setItem`) and the canvas drawing context (plain object recording the calls made); chart maths tested as pure functions; visual result verified by phase demos (headless browser screenshots)
- Run: `npm test` (on Windows from `C:\sources\MyTrade`, uppercase drive letter)

## Integrations
### Twelve Data
- Source: discovery/twelve-data.md
- Base URL: `https://api.twelvedata.com` · Auth: `apikey` query parameter (user's own free key)
- Endpoint: `GET /time_series?symbol=XAU/USD&interval=<1h|4h|1day|1week>&outputsize=500&order=asc&timezone=UTC&apikey=<key>`
- CORS: `Access-Control-Allow-Origin: *` — callable directly from the browser
- Success: `{"meta":{...},"values":[{"datetime","open","high","low","close"}],"status":"ok"}`; prices are strings; `datetime` is `YYYY-MM-DD` (1day/1week) or `YYYY-MM-DD HH:mm:ss` (intraday), in UTC when `timezone=UTC`
- Errors: `{"code":<n>,"message":"...","status":"error"}` with the same HTTP status — 401 invalid key, 400 bad parameter, 429 credit limit
- Limits (free plan): 8 credits/min, 800/day; 1 credit per `time_series` call
