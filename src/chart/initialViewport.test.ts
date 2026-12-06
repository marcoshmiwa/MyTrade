import { describe, expect, it } from "vitest";
import { initialViewport } from "./initialViewport";

describe("initialViewport", () => {
  it("shows the newest candles that fit the plot width", () => {
    expect(initialViewport(500, 800)).toEqual({ from: 400, to: 500, barSpacing: 8 });
  });

  it("shows every candle when they all fit", () => {
    expect(initialViewport(20, 800)).toEqual({ from: 0, to: 20, barSpacing: 8 });
  });

  it("is empty when there are no candles", () => {
    expect(initialViewport(0, 800)).toEqual({ from: 0, to: 0, barSpacing: 8 });
  });
});
