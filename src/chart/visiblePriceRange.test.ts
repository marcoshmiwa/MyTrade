import { describe, expect, it } from "vitest";
import { visiblePriceRange } from "./visiblePriceRange";

const candle = (low: number, high: number) => ({ time: 0, open: low, high, low, close: high });

describe("visiblePriceRange", () => {
  it("spans the lowest low and highest high, padded by 10% of the span", () => {
    expect(visiblePriceRange([candle(100, 150), candle(120, 200)], [], 0, 2)).toEqual({ min: 90, max: 210 });
  });

  it("ignores candles outside the visible indices", () => {
    const candles = [candle(1, 1000), candle(100, 150), candle(120, 200), candle(1, 1000)];
    expect(visiblePriceRange(candles, [], 1, 3)).toEqual({ min: 90, max: 210 });
  });

  it("pads a flat range by 1 on each side", () => {
    expect(visiblePriceRange([candle(50, 50)], [], 0, 1)).toEqual({ min: 49, max: 51 });
  });

  it("includes the visible values of the lines, skipping empty ones", () => {
    const line = { label: "SMA 2", color: "#000", values: [1000, null, 300] };
    expect(visiblePriceRange([candle(100, 150), candle(120, 200), candle(110, 180)], [line], 1, 3)).toEqual({ min: 91, max: 319 }); // candles 110–200, line 300 → padded by 19
  });
});
