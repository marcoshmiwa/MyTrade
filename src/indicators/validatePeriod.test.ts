import { describe, expect, it } from "vitest";
import { validatePeriod } from "./validatePeriod";

describe("validatePeriod", () => {
  it.each([0, -1, 2.5, Number.NaN, 501])("rejects %s with 500 candles", (period) => {
    expect(validatePeriod(period, 500)).toBe("Period must be a whole number from 1 to 500.");
  });

  it.each([1, 20, 500])("accepts %s with 500 candles", (period) => {
    expect(validatePeriod(period, 500)).toBeNull();
  });

  it("asks to load the chart when there are no candles", () => {
    expect(validatePeriod(20, 0)).toBe("Load the chart before adding an indicator.");
  });
});
