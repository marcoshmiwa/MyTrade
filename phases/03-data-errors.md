# P03 · F1-B5, F1-B6 — Show data errors
- **Milestone:** M1
- **Covers:** F1-AC5, F1-AC6
- **Discovery:** discovery/twelve-data.md
- **Status:** Done

## Demo
1. Run `npm run dev`; in devtools run `localStorage.setItem("mytrade.apiKey", "wrong")` and reload.
2. Expect the message "Invalid API key…" and the key form; no candles.
3. Save a valid key → candles load and the message disappears.
4. In devtools set Network to Offline and reload → expect "Network error…" message.

## Tasks
- [x] **T03.1 Classify load errors** — Covers: F1-AC5, F1-AC6
  - Files: src/candles/CandleLoadError.ts (new), src/candles/parseTimeSeries.ts, src/candles/parseTimeSeries.test.ts, src/candles/HttpGet.ts, src/candles/HttpGet.test.ts
  - Do: `CandleLoadError` is an `Error` with a `reason` (`invalid-key` | `rate-limit` | `network` | `provider`) and no methods. `parseTimeSeries` throws it with code 401 → `invalid-key`, 429 → `rate-limit`, others → `provider` (provider message kept). `HttpGet` turns a rejected fetch or unreadable body into `network`.
  - Done when: `npm test` passes `parseTimeSeries` (401, 429, 400 reasons) and `HttpGet` (rejected fetch → `network`).
- [x] **T03.2 Show the error message** — Covers: F1-AC5, F1-AC6
  - Files: src/ui/IShowMessage.ts (new), src/ui/ShowMessage.ts (new), src/ui/ShowMessage.test.ts (new), src/ui/describeLoadError.ts (new), src/ui/describeLoadError.test.ts (new), src/ShowChart.ts, src/ShowChart.test.ts, src/main.ts, index.html
  - Do: `ShowMessage` puts text in the injected element and hides it when the text is empty. `describeLoadError` gives one sentence per reason (invalid key, rate limit with "try again in a minute", network, provider message, unexpected). `ShowChart` clears the message after a successful draw; on a failure it shows the message, shows the key form for `invalid-key`, and does not touch the drawn candles. `index.html` adds a `role="alert"` message bar.
  - Done when: `npm test` passes `ShowMessage`, `describeLoadError` (each reason) and `ShowChart` (invalid key → message + form, no draw; network/rate limit → message, no draw, form stays hidden; success → message cleared); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): key "bad" (401) → "Invalid API key…" message + key form, no candles; after a good load, a network failure → "Network error…" and a 429 → "…rate limit reached… Try again in a minute.", candles stay, form stays hidden. Live run with a real wrong key / offline: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:** none.
