# Discovery: Binance klines (keyless gold candles)
- **Status:** Done
- **Date:** 2026-12-06
- **Why:** the Twelve Data free plan does not appear to include XAU/USD (its support pages put commodities in the paid Grow plan; the public demo key is refused for XAU/USD), and the user saw an empty chart with their key. Binance's public market data needs no key.

## Steps
1. `curl -D - "https://data-api.binance.vision/api/v3/klines?symbol=PAXGUSDT&interval=1d&limit=3" -H "Origin: http://localhost:5173"`
   → `200 OK`, `Access-Control-Allow-Origin: *`, no key needed; body is an array of arrays.
2. Same for `interval=1h | 4h | 1d | 1w`, `limit=500` (2026-12-06):
   - 1h → 500 candles, 2026-11-15 19:00 … 2026-12-06 14:00 UTC
   - 4h → 500 candles, 2026-09-14 08:00 … 2026-12-06 12:00 UTC
   - 1d → 500 candles, 2025-07-25 … 2026-12-06
   - 1w → 328 candles (all history), 2020-08-24 … 2026-11-30 (weeks start Monday)
   - latest close ≈ 3760.70 USDT
3. `symbol=NOPE` → `400` `{"code":-1121,"msg":"Invalid symbol."}`; `interval=2d` → `400` `{"code":-1120,"msg":"Invalid interval."}`.
4. Response headers carry `x-mbx-used-weight-1m` (2–6 per call here); the public limit is 6000 weight per minute per IP, so the app's few calls per minute are far below it. Over the limit Binance answers `429` with `{"code":-1003,"msg":"Too many requests…"}`.

## Recipe
- `GET https://data-api.binance.vision/api/v3/klines?symbol=PAXGUSDT&interval=<1h|4h|1d|1w>&limit=500` — no key, no headers, callable from the browser.
- Each row: `[openTime ms, open, high, low, close, volume, closeTime ms, …]`; prices are strings; rows are oldest first; the last row is the candle still forming.
- Candle: `time = openTime / 1000` (UTC seconds), `open/high/low/close = Number(...)`.
- Error body: `{"code": <negative n>, "msg": "..."}` — `-1003` = rate limit, anything else = provider error showing `msg`.
- Timeframe map: `1h → 1h`, `4h → 4h`, `1day → 1d`, `1week → 1w`.

## Caveats
- PAXG is a token backed by one troy ounce of gold per unit; it tracks spot gold closely but can sit slightly above or below it, and it trades 24/7 (weekend candles appear).
- Binance is restricted in some countries; whether `data-api.binance.vision` is reachable there is not verified.
