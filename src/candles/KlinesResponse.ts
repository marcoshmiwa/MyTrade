/** Binance `/api/v3/klines` body: rows `[openTime ms, open, high, low, close, ...]` (prices as strings), or an error. */
export type KlinesResponse = (string | number)[][] | { code: number; msg: string };
