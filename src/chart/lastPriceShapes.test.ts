import { describe, expect, it } from "vitest";
import { lastPriceShapes } from "./lastPriceShapes";

const plot = { left: 0, top: 0, width: 800, height: 100 };
const range = { min: 0, max: 100 };

describe("lastPriceShapes", () => {
  it("marks the last close with a dashed line across the plot", () => {
    const [line] = lastPriceShapes({ time: 1, open: 10, high: 30, low: 5, close: 25 }, range, plot);
    expect(line).toEqual({ kind: "line", x1: 0, y1: 75, x2: 800, y2: 75, color: "#26a69a", width: 1, dashed: true });
  });

  it("shows the close as a label on the axis in white on the candle's colour", () => {
    const [, box, text] = lastPriceShapes({ time: 1, open: 30, high: 30, low: 5, close: 25 }, range, plot);
    expect(box).toEqual({ kind: "rect", x: 800, y: 66, width: 70, height: 18, fill: "#ef5350" });
    expect(text).toEqual({ kind: "text", x: 806, y: 75, text: "25.00", color: "#ffffff", align: "left" });
  });

  it("draws nothing when the last close is above the visible prices", () => {
    expect(lastPriceShapes({ time: 1, open: 150, high: 160, low: 140, close: 150 }, range, plot)).toEqual([]);
  });

  it("draws nothing when the last close is below the visible prices", () => {
    expect(lastPriceShapes({ time: 1, open: -5, high: 0, low: -9, close: -5 }, range, plot)).toEqual([]);
  });
});
