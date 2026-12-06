import { describe, expect, it } from "vitest";
import { panViewport } from "./panViewport";

const start = { from: 400, to: 500, barSpacing: 8 };

describe("panViewport", () => {
  it("moves the window into the past by the shift", () => {
    expect(panViewport(start, 500, 800, 50)).toEqual({ from: 350, to: 450, barSpacing: 8 });
  });

  it("stops with the first candle at the left edge", () => {
    expect(panViewport(start, 500, 800, 1000)).toEqual({ from: 0, to: 100, barSpacing: 8 });
  });

  it("stops with the newest candle at the right edge", () => {
    expect(panViewport({ from: 300, to: 400, barSpacing: 8 }, 500, 800, -1000)).toEqual({ from: 400, to: 500, barSpacing: 8 });
  });

  it("does not move when every candle is already visible", () => {
    expect(panViewport({ from: 0, to: 50, barSpacing: 8 }, 50, 800, 10)).toEqual({ from: 0, to: 50, barSpacing: 8 });
  });
});
