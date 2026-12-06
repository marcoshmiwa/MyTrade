import { describe, expect, it } from "vitest";
import { indexToX } from "./indexToX";

const viewport = { from: 400, to: 500, barSpacing: 8 };
const plot = { left: 0, top: 0, width: 800, height: 600 };

describe("indexToX", () => {
  it("puts the newest candle half a bar from the right edge", () => {
    expect(indexToX(499, viewport, plot)).toBe(796);
  });

  it("moves one bar to the left for each older candle", () => {
    expect(indexToX(498, viewport, plot)).toBe(788);
    expect(indexToX(400, viewport, plot)).toBe(4);
  });

  it("is offset by the plot's left edge", () => {
    expect(indexToX(499, viewport, { ...plot, left: 10 })).toBe(806);
  });
});
