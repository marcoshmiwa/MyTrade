import { describe, expect, it } from "vitest";
import type { ChartView } from "./ChartView";
import { DrawChartIndicators } from "./DrawChartIndicators";

const candles = [1, 2, 3].map((close, i) => ({ time: i, open: close, high: close, low: close, close }));
const lastTwoSum = (closes: number[]) => closes.map((c, i) => (i === 0 ? null : c + closes[i - 1]));
const double = (closes: number[]) => closes.map((c) => c * 2);

function setup() {
  const view: ChartView = { candles, lines: [], panel: null, viewport: { from: 0, to: 3, barSpacing: 8 } };
  let renders = 0;
  const draw = new DrawChartIndicators(view, { sma: lastTwoSum, ema: double, rsi: double }, { execute: () => void renders++ });
  return { view, draw, renders: () => renders };
}

describe("DrawChartIndicators", () => {
  it("turns SMA and EMA into labelled lines with their calculated values, then renders once", () => {
    const { view, draw, renders } = setup();

    draw.execute(candles, [
      { id: 1, kind: "sma", period: 20 },
      { id: 2, kind: "ema", period: 50 },
    ]);

    expect(view.lines).toEqual([
      { label: "SMA 20", color: "#2962FF", values: [null, 3, 5] },
      { label: "EMA 50", color: "#FF6D00", values: [2, 4, 6] },
    ]);
    expect(renders()).toBe(1);
  });

  it("keeps a line's colour when an earlier indicator is removed", () => {
    const { view, draw } = setup();

    draw.execute(candles, [{ id: 2, kind: "ema", period: 50 }]);

    expect(view.lines).toEqual([{ label: "EMA 50", color: "#FF6D00", values: [2, 4, 6] }]);
  });

  it("puts RSI in the panel with a 0-100 scale and guides at 30 and 70, not on the price chart", () => {
    const { view, draw } = setup();

    draw.execute(candles, [{ id: 3, kind: "rsi", period: 14 }]);

    expect(view.lines).toEqual([]);
    expect(view.panel).toEqual({
      lines: [{ label: "RSI 14", color: "#8E24AA", values: [2, 4, 6] }],
      range: { min: 0, max: 100 },
      guides: [30, 70],
    });
  });

  it("removes the panel when no RSI is left", () => {
    const { view, draw } = setup();
    draw.execute(candles, [{ id: 3, kind: "rsi", period: 14 }]);

    draw.execute(candles, [{ id: 1, kind: "sma", period: 20 }]);

    expect(view.panel).toBeNull();
  });
});
