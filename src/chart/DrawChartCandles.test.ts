import { describe, expect, it } from "vitest";
import type { ChartView } from "./ChartView";
import { DrawChartCandles } from "./DrawChartCandles";

const candles = Array.from({ length: 500 }, (_, i) => ({ time: i, open: 10 + i, high: 12 + i, low: 9 + i, close: 11 + i }));

describe("DrawChartCandles", () => {
  it("stores the candles, shows the newest that fit and renders once", () => {
    const view: ChartView = { candles: [], lines: [], panel: null, viewport: { from: 0, to: 0, barSpacing: 20 } };
    let renders = 0;

    new DrawChartCandles({ width: 870 }, view, { execute: () => void renders++ }).execute(candles);

    expect(view.candles).toBe(candles);
    expect(view.viewport).toEqual({ from: 400, to: 500, barSpacing: 8 });
    expect(renders).toBe(1);
  });
});
