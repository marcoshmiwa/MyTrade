import { describe, expect, it } from "vitest";
import { indexToX } from "./indexToX";
import { zoomViewport } from "./zoomViewport";

const plot = { left: 0, top: 0, width: 800, height: 400 };
const start = { from: 400, to: 500, barSpacing: 8 };

describe("zoomViewport", () => {
  it("shows fewer, wider candles when zooming in", () => {
    const zoomed = zoomViewport(start, 500, plot, 400, 1.1);
    expect(zoomed.barSpacing).toBeCloseTo(8.8);
    expect(zoomed.to - zoomed.from).toBeLessThan(100);
  });

  it("keeps the candle under the cursor under the cursor", () => {
    const anchorX = 403; // inside the slot of candle 450 (centre 404)
    let viewport = start;
    for (let step = 0; step < 5; step++) {
      viewport = zoomViewport(viewport, 500, plot, anchorX, 1.1);
      const centre = indexToX(450, viewport, plot);
      expect(Math.abs(centre - anchorX)).toBeLessThanOrEqual(viewport.barSpacing / 2);
    }
  });

  it("shows more candles when zooming out", () => {
    const zoomed = zoomViewport(start, 500, plot, 400, 1 / 1.1);
    expect(zoomed.to - zoomed.from).toBeGreaterThan(100);
  });

  it("stops at all candles when zooming out far", () => {
    let viewport = start;
    for (let step = 0; step < 40; step++) {
      viewport = zoomViewport(viewport, 500, plot, 400, 1 / 1.1);
    }
    expect(viewport).toEqual({ from: 0, to: 500, barSpacing: 1.6 });
  });

  it("never makes candles wider than 50 px", () => {
    let viewport = start;
    for (let step = 0; step < 40; step++) {
      viewport = zoomViewport(viewport, 500, plot, 400, 1.1);
    }
    expect(viewport.barSpacing).toBe(50);
    expect(viewport.to - viewport.from).toBe(16);
  });

  it("never moves the newest candle past the right edge", () => {
    const zoomed = zoomViewport(start, 500, plot, 799, 1 / 1.1);
    expect(zoomed.to).toBe(500);
  });
});
