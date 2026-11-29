import type { Candle } from "./Candle";
import type { TimeSeriesResponse } from "./TimeSeriesResponse";
import { toUtcSeconds } from "./toUtcSeconds";

export function parseTimeSeries(body: TimeSeriesResponse): Candle[] {
  if (body.status === "error") {
    throw new Error(body.message);
  }
  return body.values.map((value) => ({
    time: toUtcSeconds(value.datetime),
    open: Number(value.open),
    high: Number(value.high),
    low: Number(value.low),
    close: Number(value.close),
  }));
}
