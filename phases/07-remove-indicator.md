# P07 · F2-B3 — Remove a moving average
- **Milestone:** M1
- **Covers:** F2-AC3
- **Discovery:** —
- **Status:** Done

## Demo
1. Run `npm run dev` with a saved key; add SMA 20 and EMA 50.
2. Expect the toolbar to list "SMA 20 ✕" and "EMA 50 ✕".
3. Click ✕ next to SMA 20 → the SMA line and its list entry disappear; the EMA 50 line stays as it was.

## Tasks
- [x] **T07.1 List the active indicators** — Covers: F2-AC3
  - Files: src/ui/indicatorListHtml.ts (new), src/ui/indicatorListHtml.test.ts (new), src/ui/IRenderIndicatorList.ts (new), src/ui/RenderIndicatorList.ts (new), src/ui/RenderIndicatorList.test.ts (new), src/AddIndicator.ts, src/AddIndicator.test.ts, src/main.ts, index.html
  - Do: `indicatorListHtml` returns one `<li>` per indicator with its label and a ✕ button carrying `data-remove="<id>"` and an aria-label (only numbers and fixed kind names reach the HTML). `RenderIndicatorList` sets it on the injected list element. `AddIndicator` re-renders the list after drawing. `index.html` adds the list to the toolbar.
  - Done when: `npm test` passes `indicatorListHtml` (label, id, aria-label; empty list → ""), `RenderIndicatorList` and `AddIndicator` (list rendered with all indicators); `npm run build` exits 0.
- [x] **T07.2 Remove an indicator** — Covers: F2-AC3
  - Files: src/IRemoveIndicator.ts (new), src/RemoveIndicator.ts (new), src/RemoveIndicator.test.ts (new), src/main.ts
  - Do: `RemoveIndicator` drops the indicator with the given id from the state, redraws the remaining indicators on the current candles and re-renders the list. `main.ts` listens for clicks on the list's ✕ buttons.
  - Done when: `npm test` passes `RemoveIndicator` (only that id removed; others kept unchanged; draw and list called with the remaining indicators); `npm run build` exits 0.
- [x] **T07.3 Fix: keep each indicator's colour when another is removed** — Covers: F2-AC3
  - Files: src/chart/DrawIndicators.ts, src/chart/DrawIndicators.test.ts
  - Do: pick the palette colour from the indicator's id instead of its position in the list.
  - Done when: `npm test` passes `DrawIndicators` (an indicator keeps its colour after an earlier one is removed); `npm run build` exits 0.

## Review
- **Demo:** 2026-11-29 — passed against the production build with `fetch` faked in Twelve Data's format (headless Edge): toolbar listed "SMA 20 ✕" and "EMA 50 ✕"; clicking ✕ on SMA 20 removed its line and list entry and left EMA 50 unchanged. First run recoloured EMA 50 (colour came from list position) — fixed by T07.3. Live-key run: `not run`.
- **Vulnerability scan:** not needed (no dependency changes).
- **Notes:** none.
