import { describe, expect, it } from "vitest";
import { CandleLoadError } from "./CandleLoadError";
import { parseKlines } from "./parseKlines";

// Rows recorded from Binance on 2026-12-06 (discovery/binance-klines.md).
const rows = [
  [1796428800000, "3741.20000000", "3758.10000000", "3735.55000000", "3753.94000000", "1830.1", 1796515199999, "0", 0, "0", "0", "0"],
  [1796515200000, "3753.94000000", "3765.28000000", "3751.83000000", "3760.63000000", "2053.29970000", 1796601599999, "0", 0, "0", "0", "0"],
];

describe("parseKlines", () => {
  it("turns rows into candles with UTC-second times and numeric prices, oldest first", () => {
    expect(parseKlines(rows)).toEqual([
      { time: 1796428800, open: 3741.2, high: 3758.1, low: 3735.55, close: 3753.94 },
      { time: 1796515200, open: 3753.94, high: 3765.28, low: 3751.83, close: 3760.63 },
    ]);
  });

  it("reports code -1003 as the rate limit", () => {
    const error = (() => {
      try {
        parseKlines({ code: -1003, msg: "Too many requests; current limit is 6000 request weight per 1 MINUTE." });
      } catch (caught) {
        return caught;
      }
    })();
    expect(error).toBeInstanceOf(CandleLoadError);
    expect((error as CandleLoadError).reason).toBe("rate-limit");
  });

  it("reports other errors as provider errors with Binance's message", () => {
    expect(() => parseKlines({ code: -1121, msg: "Invalid symbol." })).toThrow(
      expect.objectContaining({ reason: "provider", message: "Invalid symbol." }),
    );
  });

  it("returns no candles for an empty list", () => {
    expect(parseKlines([])).toEqual([]);
  });
});
