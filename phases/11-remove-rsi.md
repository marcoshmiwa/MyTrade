# P11 · F3-B2 — Remove RSI panel
- **Milestone:** M1
- **Covers:** F3-AC2
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key; add SMA 20 and RSI 14 (RSI panel appears below the price).
2. Click ✕ next to RSI 14 → the RSI panel disappears and the price chart (with SMA 20) fills the space.

## Tasks
- [x] **T11.1 Pin RSI panel removal with a test** — Covers: F3-AC2
  - Files: src/chart/DrawIndicators.test.ts
  - Do: no production change needed — `RemoveIndicator` (P07) redraws without the RSI, `DrawIndicators` removes its series, and Lightweight Charts drops a pane once its last series is removed (panes from `addSeries` are not preserved). Add a test that removing RSI removes its series and draws nothing on pane 1.
  - Done when: `npm test` passes `DrawIndicators` (after removing RSI: its series removed, remaining series all on pane 0); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): with SMA 20 and RSI 14 added, clicking ✕ on RSI 14 removed the RSI panel; the price chart with SMA 20 fills the space and the list shows only "SMA 20 ✕". Live-key run: `not run`.
- **Vulnerability scan:** `npm audit`: 0 vulnerabilities (milestone close; lightweight-charts 5.3.0, typescript 7.0.2, vite 8.4.0, vitest 5.1.2 + transitive). Node.js runtime: not scanned.
- **Notes:** none.
