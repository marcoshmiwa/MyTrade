import { describe, expect, it } from "vitest";
import { toLineData } from "./toLineData";

const candle = (time: number) => ({ time, open: 1, high: 1, low: 1, close: 1 });

describe("toLineData", () => {
  it("pairs candle times with values and skips nulls", () => {
    const candles = [candle(100), candle(200), candle(300)];

    expect(toLineData(candles, [null, 5, 6])).toEqual([
      { time: 200, value: 5 },
      { time: 300, value: 6 },
    ]);
  });
});
