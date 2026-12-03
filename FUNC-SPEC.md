# Functional Spec

### F1 — Gold chart
User sees a candlestick chart of XAU/USD and can switch timeframes.

**Behaviors**
- **F1-B1** User opens the app without a saved API key → app shows a form asking for a Twelve Data key, with a link to get a free one
- **F1-B2** User saves a key → key is stored in this browser only and the chart loads
- **F1-B3** User opens the app with a saved key → candlestick chart of XAU/USD, 1D, the most recent 500 candles, zoomable and pannable
- **F1-B4** User picks a timeframe (1h, 4h, 1D, 1W) → chart reloads with candles for that timeframe
- **F1-B5** Provider rejects the key → "invalid key" message and the key form is shown again
- **F1-B6** Rate limit is hit or the network fails → message naming the cause; the current chart stays

**Acceptance criteria**
- **F1-AC1** (B1) Given no saved key, when the app opens → the key form is shown and no chart is drawn
- **F1-AC2** (B2) Given the key form, when a key is saved → it is in browser storage and a data request is made with it
- **F1-AC3** (B3) Given a valid key, when the app opens → XAU/USD 1D candles are drawn oldest first, the last candle matching the provider's latest bar
- **F1-AC4** (B4) Given the 1D chart, when 4h is chosen → a 4h request is made and its candles replace the old ones
- **F1-AC5** (B5) Given an invalid key, when data is requested → the "invalid key" message and the key form are shown
- **F1-AC6** (B6) Given a 429 or a network error → the message names the cause and the previous candles stay on screen

**External dependencies:** Twelve Data `time_series` (see TECH-SPEC Integrations, discovery/twelve-data.md); tests fake the HTTP client

### F2 — Moving averages
User adds and removes SMA and EMA lines on the price chart.

**Behaviors**
- **F2-B1** User adds an SMA with a period (default 20) → a line is drawn over the candles
- **F2-B2** User adds an EMA with a period (default 50) → a line is drawn over the candles
- **F2-B3** User removes an indicator → its line disappears
- **F2-B4** User enters a period below 1 or above the number of candles → it is rejected with a message
- **F2-B5** User changes timeframe → active indicators are recalculated on the new candles

**Acceptance criteria**
- **F2-AC1** (B1) Given known closes, when SMA(20) is calculated → values match the reference to 1e-6 and the first 19 points are empty
- **F2-AC2** (B2) Given known closes, when EMA(50) is calculated → values match the reference (seeded with SMA, α = 2/(n+1)) to 1e-6
- **F2-AC3** (B3) Given an SMA on the chart, when it is removed → its line is gone and other indicators are untouched
- **F2-AC4** (B4) Given period 0 or a period larger than the candle count → no line is added and a message is shown
- **F2-AC5** (B5) Given SMA(20) on 1D, when switching to 1h → the SMA is recalculated from the 1h closes

**External dependencies:** none

### F3 — RSI
User adds and removes an RSI panel below the price chart.

**Behaviors**
- **F3-B1** User adds RSI (default 14) → a separate panel below the price, scaled 0–100, with guide lines at 30 and 70
- **F3-B2** User removes RSI → the panel disappears

**Acceptance criteria**
- **F3-AC1** (B1) Given known closes, when RSI(14) is calculated (Wilder smoothing) → values match the reference to 1e-6 and all values are within 0–100
- **F3-AC2** (B2) Given RSI is shown, when it is removed → the panel is gone and the price chart fills the space

**External dependencies:** none

### F4 — Symbol search
User searches for and opens any symbol (stocks, forex, crypto, commodities) · *detailed when M3 starts*

### F5 — MACD and Bollinger Bands
User adds MACD and Bollinger Bands · *detailed when M3 starts*

### F6 — Live candle
User sees the latest candle update live · *detailed when M4 starts*

### F7 — Watchlist
User keeps a watchlist of symbols · *detailed when M4 starts*

### F8 — Installable app
User installs the app on desktop and mobile · *detailed when M5 starts*

### F9 — Own chart engine
User sees, zooms and pans charts drawn by MyTrade's own chart engine (Canvas 2D), with no third-party charting library.

**Behaviors**
- **F9-B1** Chart opens → candles (green up, red down) on a price axis at the right that fits the visible candles, with the last price marked; the newest candles fill the view, latest at the right edge
- **F9-B2** Time axis along the bottom with grid lines → labels show hours on 1h/4h and dates on 1D/1W
- **F9-B3** User scrolls the mouse wheel → the chart zooms in or out, keeping the candle under the cursor in place
- **F9-B4** User drags the chart → it pans through older and newer candles, stopping at the first and last candle
- **F9-B5** Window is resized or the screen is high-resolution → the chart redraws to fill its area and stays sharp
- **F9-B6** User adds SMA/EMA → a line in its colour over the candles, with its name and latest value on the price axis
- **F9-B7** User adds RSI → a panel below the price (about a quarter of the height) with a fixed 0–100 scale and dashed lines at 30 and 70, zooming and panning with the candles; removing RSI gives the price the full height again
- **F9-B8** App opens → MyTrade's engine is the only chart; the TradingView library and logo are gone and every M1 behavior still works

**Acceptance criteria**
- **F9-AC1** (B1) Given 500 daily candles, when the chart opens → the newest candle sits at the right edge, up candles are green and down candles red, the price labels cover the visible lows and highs, and the last close is marked on the axis
- **F9-AC2** (B2) Given 1h candles, when drawn → time labels show hours (with the date where a new day starts); given 1D → dates and months; grid lines line up with the labels
- **F9-AC3** (B3) Given the chart, when the wheel scrolls up over a candle → fewer candles are visible and that candle stays under the cursor; scrolling down → more candles, up to all of them
- **F9-AC4** (B4) Given a zoomed-in chart, when dragged right → older candles come into view; panning stops at the first and the last candle
- **F9-AC5** (B5) Given a pixel ratio of 2 → the canvas has twice as many pixels as its on-screen size; when the window is resized → the chart redraws at the new size
- **F9-AC6** (B6) Given SMA 20 and EMA 50 added → both lines follow the candles through zoom and pan, each with its label and latest value on the price axis; removing one removes only its line
- **F9-AC7** (B7) Given RSI 14 added → a panel with a 0–100 axis and dashed lines at 30 and 70, lined up with the candles through zoom and pan; when removed → the price chart fills the space
- **F9-AC8** (B8) Given the app, when it opens → no TradingView logo, lightweight-charts is absent from `package.json` and the build, and the M1 demos P01–P11 pass on the new engine

**External dependencies:** none (Canvas 2D is built into the browser)
