import { describe, expect, it } from "vitest";
import { chartShapes } from "./chartShapes";
import { DrawChartCandles } from "./DrawChartCandles";
import type { IPaintShapes } from "./IPaintShapes";

const candles = Array.from({ length: 500 }, (_, i) => ({ time: i, open: 10 + i, high: 12 + i, low: 9 + i, close: 11 + i }));

describe("DrawChartCandles", () => {
  it("paints the shapes for the newest candles that fit, at the canvas size", () => {
    const painted: Parameters<IPaintShapes["execute"]>[] = [];
    const canvas = { width: 870, height: 400 };

    new DrawChartCandles(canvas, { execute: (...args) => void painted.push(args) }).execute(candles);

    expect(painted).toEqual([[chartShapes(candles, { from: 400, to: 500, barSpacing: 8 }, canvas), 870, 400]]);
  });
});
