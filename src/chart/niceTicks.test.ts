import { describe, expect, it } from "vitest";
import { niceTicks } from "./niceTicks";

describe("niceTicks", () => {
  it("uses a round step and stays inside the range", () => {
    expect(niceTicks(2637, 2872, 10)).toEqual([2650, 2675, 2700, 2725, 2750, 2775, 2800, 2825, 2850]);
  });

  it("reaches within one step of both ends", () => {
    const ticks = niceTicks(2637, 2872, 10);
    expect(ticks[0] - 2637).toBeLessThan(25);
    expect(2872 - ticks[ticks.length - 1]).toBeLessThan(25);
  });

  it("never returns more ticks than asked for, plus the end point", () => {
    expect(niceTicks(0, 100, 4).length).toBeLessThanOrEqual(5);
  });

  it("works for small prices without floating-point noise", () => {
    expect(niceTicks(0.1, 0.35, 5)).toEqual([0.1, 0.15, 0.2, 0.25, 0.3, 0.35]);
  });

  it("returns no ticks for an empty range or no room", () => {
    expect(niceTicks(5, 5, 10)).toEqual([]);
    expect(niceTicks(0, 100, 0)).toEqual([]);
  });
});
