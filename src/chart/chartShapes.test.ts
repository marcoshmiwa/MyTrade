import { describe, expect, it } from "vitest";
import { chartShapes } from "./chartShapes";

const candles = Array.from({ length: 200 }, (_, i) => ({ time: i, open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i }));
const size = { width: 870, height: 400 };
const viewport = { from: 100, to: 200, barSpacing: 8 };

describe("chartShapes", () => {
  it("ends the newest candle's body within one bar of the plot's right edge", () => {
    const bodies = chartShapes(candles, [], viewport, size).filter((shape) => shape.kind === "rect" && shape.width < 70);
    const newest = bodies[bodies.length - 1];
    expect(newest.kind === "rect" && 800 - (newest.x + newest.width)).toBeLessThan(8);
  });

  it("draws the visible candles, the price axis and the last price", () => {
    const shapes = chartShapes(candles, [], viewport, size);
    expect(shapes.filter((shape) => shape.kind === "rect" && shape.width < 70)).toHaveLength(100);
    expect(shapes.some((shape) => shape.kind === "text" && shape.text === "301.00" && shape.color === "#ffffff")).toBe(true);
    expect(shapes.some((shape) => shape.kind === "line" && shape.x1 === 800 && shape.x2 === 800)).toBe(true);
  });

  it("draws nothing without candles", () => {
    expect(chartShapes([], [], { from: 0, to: 0, barSpacing: 8 }, size)).toEqual([]);
  });

  it("leaves a strip for the time axis below the plot", () => {
    const shapes = chartShapes(candles, [], viewport, size);
    expect(shapes).toContainEqual({ kind: "line", x1: 0, y1: 372, x2: 800, y2: 372, color: "#d0d0d0", width: 1, dashed: false });
  });

  it("draws the grid before the candles so candles sit on top", () => {
    const shapes = chartShapes(candles, [], viewport, size);
    const firstGrid = shapes.findIndex((shape) => shape.kind === "line" && shape.color === "#eeeeee");
    const firstBody = shapes.findIndex((shape) => shape.kind === "rect");
    expect(firstGrid).toBeGreaterThanOrEqual(0);
    expect(firstGrid).toBeLessThan(firstBody);
  });

  it("draws the lines after the candles, with their labels", () => {
    const line = { label: "SMA 2", color: "#2962FF", values: candles.map((c) => c.close) };
    const shapes = chartShapes(candles, [line], viewport, size);
    const lastBody = shapes.map((shape) => shape.kind).lastIndexOf("rect", shapes.findIndex((shape) => shape.kind === "path"));
    expect(shapes.findIndex((shape) => shape.kind === "path")).toBeGreaterThan(lastBody);
    expect(shapes.some((shape) => shape.kind === "text" && shape.text === "SMA 2")).toBe(true);
  });
});
