import { describe, expect, it } from "vitest";
import { chartShapes } from "./chartShapes";
import type { IPaintShapes } from "./IPaintShapes";
import { RenderChart } from "./RenderChart";

const candles = Array.from({ length: 50 }, (_, i) => ({ time: i, open: 10 + i, high: 12 + i, low: 9 + i, close: 11 + i }));

describe("RenderChart", () => {
  it("paints the view's shapes at the canvas size", () => {
    const painted: Parameters<IPaintShapes["execute"]>[] = [];
    const canvas = { width: 870, height: 400 };
    const view = { candles, viewport: { from: 10, to: 50, barSpacing: 12 } };

    new RenderChart(canvas, { execute: (...args) => void painted.push(args) }, view).execute();

    expect(painted).toEqual([[chartShapes(candles, view.viewport, canvas), 870, 400]]);
  });
});
