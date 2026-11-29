import { describe, expect, it } from "vitest";
import { CandleLoadError } from "./CandleLoadError";
import { parseTimeSeries } from "./parseTimeSeries";

function errorOf(code: number, message: string): CandleLoadError {
  try {
    parseTimeSeries({ status: "error", code, message });
  } catch (error) {
    return error as CandleLoadError;
  }
  throw new Error("expected parseTimeSeries to throw");
}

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

  it("throws an invalid-key error for code 401", () => {
    const error = errorOf(401, "**apikey** parameter is incorrect");
    expect(error).toBeInstanceOf(CandleLoadError);
    expect(error.reason).toBe("invalid-key");
  });

  it("throws a rate-limit error for code 429", () => {
    expect(errorOf(429, "You have run out of API credits").reason).toBe("rate-limit");
  });

  it("throws a provider error with the provider message for other codes", () => {
    const error = errorOf(400, "Invalid interval");
    expect(error.reason).toBe("provider");
    expect(error.message).toBe("Invalid interval");
  });
});
