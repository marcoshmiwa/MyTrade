# Discovery — Twelve Data time_series

- **Status:** Done

Goal: confirm we can load XAU/USD candles straight from the browser for F1.

## Steps
1. `GET https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=1day&outputsize=3&apikey=demo`
   → HTTP 401 `{"code":401,"message":"The 'demo' API key is only used for initial familiarity...","status":"error"}`.
   Response headers include `Access-Control-Allow-Origin: *` and `Access-Control-Allow-Methods: GET, OPTIONS` → browser calls are allowed.
2. `symbol=AAPL&interval=1day&outputsize=3&apikey=demo` → HTTP 200
   `{"meta":{"symbol":"AAPL","interval":"1day",...},"values":[{"datetime":"2026-11-27","open":"358.20999","high":"359.5","low":"355.64001","close":"358.54001","volume":"22683900"},...],"status":"ok"}`
3. `symbol=EUR/USD&interval=1day` → HTTP 200, same shape, no `volume` field for currencies.
4. `apikey=invalidkey123` → HTTP 401 `{"code":401,"message":"**apikey** parameter is incorrect or not specified...","status":"error"}`
5. `interval=3h` → HTTP 400 `{"code":400,"message":"Invalid **interval** provided: 3h. Supported intervals: 1min, 5min, 15min, 30min, 45min, 1h, 2h, 4h, 8h, 1day, 1week, 1month","status":"error",...}`
6. `symbol=EUR/USD&interval=4h&timezone=UTC` → `datetime` like `"2026-11-29 20:00:00"`, newest first by default.
7. `interval=1week&order=asc&timezone=UTC` → values oldest first, `datetime` like `"2026-11-23"`.

## Recipe
- Request: `GET https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=<1h|4h|1day|1week>&outputsize=500&order=asc&timezone=UTC&apikey=<key>`
- Success when `status === "ok"`: map each `values[i]` to a candle; parse prices with `Number(...)`; time = `Date.parse(datetime.replace(" ", "T") + "Z") / 1000` (date-only becomes midnight UTC).
- Error when `status === "error"`: `code` 401 → invalid key; 429 → rate limit (from docs, not observed); anything else → show `message`.
- Network failure (fetch rejects) → network error.
- Free plan: 8 credits/min, 800/day, 1 credit per call.

## Open
- XAU/USD on the free plan could not be confirmed with the demo key; confirm at the first demo with a real free key. Fallback if it is not served: a configurable symbol (e.g. a gold proxy) — record under Learnings.

## Spec updates
- TECH-SPEC `### Integrations → Twelve Data` filled from this recipe.
