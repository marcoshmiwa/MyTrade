import { describe, expect, it } from "vitest";
import { candleShapes } from "./candleShapes";

const plot = { left: 0, top: 0, width: 100, height: 100 };
const range = { min: 0, max: 100 };
const up = { time: 1, open: 40, high: 90, low: 10, close: 60 };
const down = { time: 2, open: 60, high: 70, low: 30, close: 40 };
const viewport = { from: 0, to: 2, barSpacing: 10 };

describe("candleShapes", () => {
  it("draws a wick from high to low at the candle's centre", () => {
    const [wick] = candleShapes([up, down], viewport, range, plot);
    expect(wick).toEqual({ kind: "line", x1: 85, y1: 10, x2: 85, y2: 90, color: "#26a69a", width: 1, dashed: false });
  });

  it("draws a body from open to close, 70% of the bar wide", () => {
    const body = candleShapes([up, down], viewport, range, plot)[1];
    expect(body).toEqual({ kind: "rect", x: 81.5, y: 40, width: 7, height: 20, fill: "#26a69a" });
  });

  it("colours up candles green and down candles red", () => {
    const shapes = candleShapes([up, down], viewport, range, plot);
    expect(shapes.map((shape) => (shape.kind === "rect" ? shape.fill : shape.kind === "line" ? shape.color : ""))).toEqual([
      "#26a69a",
      "#26a69a",
      "#ef5350",
      "#ef5350",
    ]);
  });

  it("keeps a flat candle's body at least 1 px tall", () => {
    const flat = { time: 3, open: 50, high: 50, low: 50, close: 50 };
    const body = candleShapes([flat], { from: 0, to: 1, barSpacing: 10 }, range, plot)[1];
    expect(body.kind === "rect" && body.height).toBe(1);
  });

  it("draws only the visible candles", () => {
    expect(candleShapes([up, down, up], { from: 1, to: 2, barSpacing: 10 }, range, plot)).toHaveLength(2);
  });
});
