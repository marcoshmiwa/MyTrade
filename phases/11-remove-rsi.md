# P11 · F3-B2 — Remove RSI panel
- **Milestone:** M1
- **Covers:** F3-AC2
- **Discovery:** —
- **Status:** Building

## Demo
1. Run `npm run dev` with a saved key; add SMA 20 and RSI 14 (RSI panel appears below the price).
2. Click ✕ next to RSI 14 → the RSI panel disappears and the price chart (with SMA 20) fills the space.

## Tasks
- [x] **T11.1 Pin RSI panel removal with a test** — Covers: F3-AC2
  - Files: src/chart/DrawIndicators.test.ts
  - Do: no production change needed — `RemoveIndicator` (P07) redraws without the RSI, `DrawIndicators` removes its series, and Lightweight Charts drops a pane once its last series is removed (panes from `addSeries` are not preserved). Add a test that removing RSI removes its series and draws nothing on pane 1.
  - Done when: `npm test` passes `DrawIndicators` (after removing RSI: its series removed, remaining series all on pane 0); `npm run build` exits 0.

## Review
