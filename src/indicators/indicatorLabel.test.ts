import { describe, expect, it } from "vitest";
import { indicatorLabel } from "./indicatorLabel";

describe("indicatorLabel", () => {
  it("names the indicator with its period", () => {
    expect(indicatorLabel({ id: 1, kind: "sma", period: 20 })).toBe("SMA 20");
  });
});
