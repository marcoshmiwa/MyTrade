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
User sees, zooms and pans charts drawn by MyTrade's own chart engine · *detailed when M2 starts*
