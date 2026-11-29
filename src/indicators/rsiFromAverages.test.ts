import { describe, expect, it } from "vitest";
import { rsiFromAverages } from "./rsiFromAverages";

describe("rsiFromAverages", () => {
  it("turns equal gains and losses into 50", () => {
    expect(rsiFromAverages(1, 1)).toBe(50);
  });

  it("returns 100 when there are no losses", () => {
    expect(rsiFromAverages(2, 0)).toBe(100);
  });

  it("returns 0 when there are no gains", () => {
    expect(rsiFromAverages(0, 2)).toBe(0);
  });
});
