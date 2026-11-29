# P02 · F1-B1, F1-B2 — Ask for and save the API key
- **Milestone:** M1
- **Covers:** F1-AC1, F1-AC2
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` and open the printed URL in a private window (no saved key).
2. Expect a form asking for a Twelve Data API key with a link to get a free one, and no candles.
3. Paste your key and press Save → the form disappears and XAU/USD daily candles load; `localStorage.getItem("mytrade.apiKey")` returns the key.

## Tasks
- [x] **T02.1 Show the key form when no key is saved** — Covers: F1-AC1
  - Files: src/ui/IToggleKeyForm.ts (new), src/ui/ToggleKeyForm.ts (new), src/ui/ToggleKeyForm.test.ts (new), src/ShowChart.ts, src/ShowChart.test.ts, src/main.ts, index.html
  - Do: `ToggleKeyForm` sets the injected form element's `hidden` to the opposite of the given visibility. `ShowChart` shows the form and stops when there is no key; hides it before fetching when there is one. `index.html` adds the form (key input, Save button, link to https://twelvedata.com/pricing) above the chart, hidden by default.
  - Done when: `npm test` passes `ToggleKeyForm` (true → visible, false → hidden) and `ShowChart` (no key → form shown and no fetch; key → form hidden, fetch, draw); `npm run build` exits 0.
- [x] **T02.2 Save the key and load the chart** — Covers: F1-AC2
  - Files: src/settings/ISaveApiKey.ts (new), src/settings/SaveApiKey.ts (new), src/settings/SaveApiKey.test.ts (new), src/ISubmitApiKey.ts (new), src/SubmitApiKey.ts (new), src/SubmitApiKey.test.ts (new), src/main.ts
  - Do: `SaveApiKey` writes the trimmed key to `mytrade.apiKey` in the injected storage. `SubmitApiKey` saves the key, then runs `IShowChart`. `main.ts` handles the form's submit (prevent default, pass the input value).
  - Done when: `npm test` passes `SaveApiKey` (stores trimmed key under `mytrade.apiKey`) and `SubmitApiKey` (save happens before show); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): fresh profile shows the key form and makes 0 requests; submitting "  my-free-key  " stores "my-free-key", hides the form, makes 1 request with that key and draws the candles. Live-key run: `not run` (no key available to Claude).
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:** none.
