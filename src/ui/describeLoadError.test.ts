import { describe, expect, it } from "vitest";
import { CandleLoadError } from "../candles/CandleLoadError";
import { describeLoadError } from "./describeLoadError";

describe("describeLoadError", () => {
  it("describes the rate limit and says when to retry", () => {
    expect(describeLoadError(new CandleLoadError("rate-limit", "x"))).toBe("Binance rate limit reached. Try again in a minute.");
  });

  it("describes a network error", () => {
    expect(describeLoadError(new CandleLoadError("network", "Failed to fetch"))).toBe(
      "Network error: could not reach Binance. Check your connection.",
    );
  });

  it("includes Binance's message", () => {
    expect(describeLoadError(new CandleLoadError("provider", "Invalid symbol."))).toBe("Binance error: Invalid symbol.");
  });

  it("describes anything else as unexpected", () => {
    expect(describeLoadError(new Error("boom"))).toBe("Unexpected error: boom");
  });
});
