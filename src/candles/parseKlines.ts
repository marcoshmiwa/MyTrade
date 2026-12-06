import type { Candle } from "./Candle";
import { CandleLoadError } from "./CandleLoadError";
import type { KlinesResponse } from "./KlinesResponse";

export function parseKlines(body: KlinesResponse): Candle[] {
  if (!Array.isArray(body)) {
    throw new CandleLoadError(body.code === -1003 ? "rate-limit" : "provider", body.msg);
  }
  return body.map((row) => ({
    time: Number(row[0]) / 1000,
    open: Number(row[1]),
    high: Number(row[2]),
    low: Number(row[3]),
    close: Number(row[4]),
  }));
}
