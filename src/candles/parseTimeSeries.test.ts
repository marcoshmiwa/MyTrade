import { describe, expect, it } from "vitest";
import { parseTimeSeries } from "./parseTimeSeries";

describe("parseTimeSeries", () => {
  it("turns string prices into numbers and keeps oldest-first order", () => {
    const candles = parseTimeSeries({
      status: "ok",
      values: [
        { datetime: "2026-11-26", open: "2650.10", high: "2660.5", low: "2640", close: "2655.25" },
        { datetime: "2026-11-27", open: "2655.25", high: "2670", low: "2650.75", close: "2668.40" },
      ],
    });

    expect(candles).toEqual([
      { time: Date.UTC(2026, 10, 26) / 1000, open: 2650.1, high: 2660.5, low: 2640, close: 2655.25 },
      { time: Date.UTC(2026, 10, 27) / 1000, open: 2655.25, high: 2670, low: 2650.75, close: 2668.4 },
    ]);
  });

  it("throws the provider message for an error body", () => {
    expect(() => parseTimeSeries({ status: "error", code: 400, message: "Invalid interval" })).toThrow(
      "Invalid interval",
    );
  });
});
