import { describe, expect, it } from "vitest";
import { CandleLoadError } from "../candles/CandleLoadError";
import { describeLoadError } from "./describeLoadError";

describe("describeLoadError", () => {
  it("describes an invalid key", () => {
    expect(describeLoadError(new CandleLoadError("invalid-key", "x"))).toBe(
      "Invalid API key. Enter a valid Twelve Data key.",
    );
  });

  it("describes the rate limit and says when to retry", () => {
    expect(describeLoadError(new CandleLoadError("rate-limit", "x"))).toContain("Try again in a minute");
  });

  it("describes a network error", () => {
    expect(describeLoadError(new CandleLoadError("network", "Failed to fetch"))).toMatch(/^Network error/);
  });

  it("includes the provider message", () => {
    expect(describeLoadError(new CandleLoadError("provider", "Invalid interval"))).toBe(
      "Twelve Data error: Invalid interval",
    );
  });

  it("describes anything else as unexpected", () => {
    expect(describeLoadError(new Error("boom"))).toBe("Unexpected error: boom");
  });
});
