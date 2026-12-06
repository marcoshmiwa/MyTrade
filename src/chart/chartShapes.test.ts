import { describe, expect, it } from "vitest";
import { chartShapes } from "./chartShapes";

const candles = Array.from({ length: 200 }, (_, i) => ({ time: i, open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i }));
const size = { width: 870, height: 400 };
const viewport = { from: 100, to: 200, barSpacing: 8 };

describe("chartShapes", () => {
  it("ends the newest candle's body within one bar of the plot's right edge", () => {
    const bodies = chartShapes(candles, viewport, size).filter((shape) => shape.kind === "rect" && shape.width < 70);
    const newest = bodies[bodies.length - 1];
    expect(newest.kind === "rect" && 800 - (newest.x + newest.width)).toBeLessThan(8);
  });

  it("draws the visible candles, the price axis and the last price", () => {
    const shapes = chartShapes(candles, viewport, size);
    expect(shapes.filter((shape) => shape.kind === "rect" && shape.width < 70)).toHaveLength(100);
    expect(shapes.some((shape) => shape.kind === "text" && shape.text === "301.00" && shape.color === "#ffffff")).toBe(true);
    expect(shapes.some((shape) => shape.kind === "line" && shape.x1 === 800 && shape.x2 === 800)).toBe(true);
  });

  it("draws nothing without candles", () => {
    expect(chartShapes([], { from: 0, to: 0, barSpacing: 8 }, size)).toEqual([]);
  });
});
