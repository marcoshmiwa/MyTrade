import type { ISeriesApi } from "lightweight-charts";
import { describe, expect, it } from "vitest";
import { DrawCandles } from "./DrawCandles";

describe("DrawCandles", () => {
  it("sets the candles as the series data", () => {
    const received: unknown[] = [];
    const series = { setData: (data: unknown) => received.push(data) } as Pick<ISeriesApi<"Candlestick">, "setData">;
    const candles = [{ time: 1795737600, open: 1, high: 2, low: 0.5, close: 1.5 }];

    new DrawCandles(series).execute(candles);

    expect(received).toEqual([candles]);
  });
});
