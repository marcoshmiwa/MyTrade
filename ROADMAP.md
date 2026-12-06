# Roadmap

## Vision
MyTrade is a free, open-source charting app in the spirit of TradingView: anyone can open charts of gold, stocks, forex and crypto and analyze them with technical indicators. It runs in the browser first and later installs on desktop and mobile, using free data sources with no account and no paid server. MyTrade draws its charts with its own chart engine, not a third-party charting library.

## Out of Scope
- Placing trades or connecting to brokers
- Social features (publishing ideas, comments, followers)
- Our own scripting language (Pine-like)
- User accounts and cloud sync
- Paid real-time data feeds

## Features
- **F1** User can view a candlestick chart of gold (XAU/USD) and switch timeframes
- **F2** User can add and remove moving averages (SMA, EMA) on the chart
- **F3** User can add and remove an RSI panel below the chart
- **F4** User can search for and open any symbol (stocks, forex, crypto, commodities)
- **F5** User can add MACD and Bollinger Bands
- **F6** User can see the latest candle update live
- **F7** User can keep a watchlist of symbols
- **F8** User can install the app on desktop and mobile
- **F9** User sees, zooms and pans charts drawn by MyTrade's own chart engine
- **F10** User sees gold candles without needing an API key or an account

## Milestones
### M1 — Analyze gold with basic indicators
- **Status:** Done
- **Features:** F1, F2, F3
- **Phases:**
  - **P01** F1-B3 · Gold 1D candlestick chart — Covers: F1-AC3 · Discovery: twelve-data · Status: Done
    - Demo: with a key set in browser storage, `npm run dev` shows XAU/USD daily candles that zoom and pan.
  - **P02** F1-B1, F1-B2 · Ask for and save the API key — Covers: F1-AC1, F1-AC2 · Discovery: — · Status: Done
    - Demo: in a fresh browser the key form appears; saving a key loads the chart.
  - **P03** F1-B5, F1-B6 · Show data errors — Covers: F1-AC5, F1-AC6 · Discovery: — · Status: Done
    - Demo: a wrong key shows "invalid key" and the form; loading while offline shows a network message.
  - **P04** F1-B4 · Switch timeframe — Covers: F1-AC4 · Discovery: — · Status: Done
    - Demo: clicking 1h / 4h / 1D / 1W reloads the chart with that timeframe.
  - **P05** F2-B1 · Add SMA — Covers: F2-AC1 · Discovery: — · Status: Done
    - Demo: adding SMA 20 draws a line over the candles.
  - **P06** F2-B2 · Add EMA — Covers: F2-AC2 · Discovery: — · Status: Done
    - Demo: adding EMA 50 draws a second line over the candles.
  - **P07** F2-B3 · Remove a moving average — Covers: F2-AC3 · Discovery: — · Status: Done
    - Demo: removing the SMA leaves only the EMA line.
  - **P08** F2-B4 · Reject an invalid period — Covers: F2-AC4 · Discovery: — · Status: Done
    - Demo: entering period 0 shows a message and no line is added.
  - **P09** F2-B5 · Recalculate indicators on timeframe change — Covers: F2-AC5 · Discovery: — · Status: Done
    - Demo: with SMA 20 on 1D, switching to 1h redraws the SMA on hourly candles.
  - **P10** F3-B1 · Add RSI panel — Covers: F3-AC1 · Discovery: — · Status: Done
    - Demo: adding RSI 14 shows a 0–100 panel with 30/70 lines under the chart.
  - **P11** F3-B2 · Remove RSI panel — Covers: F3-AC2 · Discovery: — · Status: Done
    - Demo: removing RSI makes the price chart fill the space again.

### M2 — Own chart engine: the same screen as M1, drawn by MyTrade's own code
- **Status:** Done
- **Features:** F9
- **Phases:** built behind a temporary `?chart=own` address until P19 makes the new engine the only chart and removes the switch
  - **P12** F9-B1 · Candles and price axis — Covers: F9-AC1 · Discovery: — · Status: Done
    - Demo: `/?chart=own` shows XAU/USD candles in green and red with a price axis and the last-price marker, and no TradingView logo.
  - **P13** F9-B2 · Time axis and grid — Covers: F9-AC2 · Discovery: — · Status: Done
    - Demo: 1D shows dates along the bottom; switching to 1h shows hours, with grid lines under the labels.
  - **P14** F9-B3 · Zoom — Covers: F9-AC3 · Discovery: — · Status: Done
    - Demo: scrolling the wheel over a candle zooms in and out around it.
  - **P15** F9-B4 · Pan — Covers: F9-AC4 · Discovery: — · Status: Done
    - Demo: dragging moves through older candles and stops at the first one.
  - **P16** F9-B5 · Resize and sharpness — Covers: F9-AC5 · Discovery: — · Status: Done
    - Demo: resizing the window redraws the chart to fit; text stays sharp on a high-resolution screen.
  - **P17** F9-B6 · Moving-average lines — Covers: F9-AC6 · Discovery: — · Status: Done
    - Demo: SMA 20 and EMA 50 draw over the candles and stay aligned while zooming and panning.
  - **P18** F9-B7 · RSI panel — Covers: F9-AC7 · Discovery: — · Status: Done
    - Demo: RSI 14 appears below with 0–100 and 30/70 lines, then disappears when removed.
  - **P19** F9-B8 · Switch over and remove TradingView — Covers: F9-AC8 · Discovery: — · Status: Done
    - Demo: the normal address shows MyTrade's chart, the M1 demos pass, and lightweight-charts is gone.

### M3 — Gold without a key: the chart loads real gold prices on first open, no sign-up
- **Status:** Done
- **Features:** F10
- **Phases:**
  - **P20** F10-B1, F10-B2 · Load gold from Binance without a key — Covers: F10-AC1, F10-AC2, F10-AC3 · Discovery: binance-klines · Status: Done
    - Demo: a fresh browser shows real gold candles straight away (no key form); 1h/4h/1W reload from Binance; an offline load shows the network message and keeps the chart.

### M4 — Any market
- **Status:** Planned
- **Features:** F4, F5

### M5 — Live and personal
- **Status:** Planned
- **Features:** F6, F7

### M6 — Installable everywhere
- **Status:** Planned
- **Features:** F8

## Backlog
- Drawing tools (trend lines, horizontal levels)
- Price alerts (needs a server to run while the app is closed)
- Keep the demo harness (fake Binance data + headless Edge screenshots, plus a live mode) in the repo so demos can be rerun
- Multi-chart layouts
- Choice of data provider
- Crosshair with OHLC readout on hover
- Touch zoom and pan (pinch, one-finger drag) for phones and tablets — natural fit for M6 (installable)
- Redraw when the screen's pixel ratio changes without a resize (window moved to another monitor)

## Learnings
- 2026-11-29 (M1): The user asked for "AUXUSD"; interpreted as XAUUSD, the standard code for spot gold in US dollars. Data comes from Twelve Data with a key each user brings, so M1 needs no server.
- 2026-11-29 (M1 / P01): Demos are verified against the production build with `fetch` faked in Twelve Data's format (headless Edge); the live-key step stays `not run` until the user adds a free key.
- 2026-11-29 (M1 / P01): On Windows, npm/Vitest must run from an uppercase-drive path (`C:\`), otherwise Vitest loads twice and all suites fail.
- 2026-11-29 (M1 retro): Milestone done — 11 phases, 85 tests, `npm audit` 0 vulnerabilities.
  - Worked: running every demo against the real production build in headless Edge with a fake Twelve Data caught three bugs that unit tests passed (no hours on the intraday axis, indicator colour shifting after a removal, RSI axis padded to 120).
  - Didn't: no live Twelve Data key was available, so "XAU/USD is served on the free plan" is still unverified; the user's first run with a real key is the open check.
  - Didn't: `ShowChart` now takes 7 dependencies; M2's symbol switching will add more, so split it when that phase is planned.
  - Change next: start M2 with a discovery using a real key (XAU/USD on the free plan, symbol search endpoint, credit cost per call).
- 2026-12-03 (re-plan): The user does not want TradingView's chart library (lightweight-charts) to draw the chart, so MyTrade gets its own chart engine. New feature F9 and milestone M2 (Own chart engine) were inserted before "Any market"; the later milestones moved down one (M3 Any market, M4 Live and personal, M5 Installable); the M1 retro's "start M2 with a discovery" now applies to M3. Crosshair joins the OHLC-on-hover backlog item. Open question: whether gold data moves from Twelve Data to Binance PAXGUSDT (keyless, tested 2026-11-30); Twelve Data's support pages put commodities in the paid Grow plan.
- 2026-12-06 (M2 / P12): The own chart engine draws as a list of plain shapes painted by one canvas class; candles, price axis and last price passed the headless demo on the first try, so the approach holds for the remaining M2 phases.
- 2026-12-06 (M2 retro): Milestone done — 8 phases (P12–P19), 169 tests, `npm audit` 0 vulnerabilities; MyTrade now draws every chart itself on Canvas 2D and lightweight-charts is gone.
  - Worked: building as a list of plain shapes painted by one canvas class kept every piece testable without a browser; the `?chart=own` switch kept the app working through all of M2; the new engine shows exactly the M1 values for the same data (SMA 20 2844.14, EMA 50 2817.31, RSI 14 63.03) and all eleven M1 demos replayed unchanged.
  - Worked: headless-browser demos caught what unit tests could not again — the last-price mark leaving the plot when zoomed (T14.4) and the canvas not filling its area before P16.
  - Didn't: still no live Twelve Data key run, and the data-source question (Twelve Data free plan may not include XAU/USD; Binance PAXGUSDT is keyless) is still open; the demo harness still lives only in a temporary folder.
  - Change next: settle the gold data source before M3 (Any market) — it decides which symbols M3 can search — and move the demo harness into the repo.
- 2026-12-06 (re-plan): With their Twelve Data key the user saw an empty chart and no message; the free plan most likely does not include XAU/USD. The user chose Binance's keyless public data for gold (PAXG/USDT, a token backed by one troy ounce of gold per unit; tracks spot closely, trades 24/7). New feature F10 and milestone M3 (Gold without a key) were inserted before "Any market"; later milestones moved down one (M4 Any market, M5 Live and personal, M6 Installable). The API-key form (F1-B1, F1-B2, F1-B5) is retired by F10. Twelve Data may return in M4 for stocks.
- 2026-12-06 (M3 retro): Milestone done — 1 phase (P20), 156 tests. The app now opens straight onto real gold prices from Binance with no key; the key form, settings and Twelve Data code are gone.
  - Worked: the first live-data run (real Binance in headless Edge) drew real candles correctly on 1D and 1h, so the chart engine handles real data; Binance needed no account, so the check could run here instead of waiting for the user.
  - Didn't: the cause of the user's empty chart with their Twelve Data key was not reproduced (no access to their key); if an empty chart ever shows again, capture the browser console and the response.
  - Change next: M4 (Any market) needs a data source for stocks — Binance covers crypto only — so it starts with a discovery of keyless or free-key stock data.

- 2026-12-06 (correction): The user's "empty chart, no message" was not caused by Twelve Data. The long-running dev server cached a half-written module while files were being rewritten (`… does not provide an export named …` in the Vite log), so the page crashed on load before drawing or showing a message. Restarting the dev server fixed it. Whether the Twelve Data free plan serves XAU/USD remains unverified; the switch to keyless Binance stands on its own merits. Lesson: restart `npm run dev` after a batch of file rewrites, and check the dev server log first when the user's page shows nothing.
