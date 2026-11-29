import type { Candle } from "./Candle";
import { CandleLoadError } from "./CandleLoadError";
import type { TimeSeriesResponse } from "./TimeSeriesResponse";
import { toUtcSeconds } from "./toUtcSeconds";

export function parseTimeSeries(body: TimeSeriesResponse): Candle[] {
  if (body.status === "error") {
    const reason = body.code === 401 ? "invalid-key" : body.code === 429 ? "rate-limit" : "provider";
    throw new CandleLoadError(reason, body.message);
  }
  return body.values.map((value) => ({
    time: toUtcSeconds(value.datetime),
    open: Number(value.open),
    high: Number(value.high),
    low: Number(value.low),
    close: Number(value.close),
  }));
}
