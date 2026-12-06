import { describe, expect, it } from "vitest";
import type { ChartView } from "./ChartView";
import { PanChart } from "./PanChart";

const candles = Array.from({ length: 500 }, (_, i) => ({ time: i, open: 1, high: 2, low: 0, close: 1 }));
const newest = { from: 400, to: 500, barSpacing: 8 };

function setup(view: ChartView) {
  let renders = 0;
  const pan = new PanChart({ width: 870 }, view, { execute: () => void renders++ });
  return { pan, renders: () => renders };
}

describe("PanChart", () => {
  it("shows older candles when dragged right, then renders", () => {
    const view: ChartView = { candles, lines: [], panel: null, viewport: newest };
    const { pan, renders } = setup(view);

    pan.execute(newest, 400);

    expect(view.viewport).toEqual({ from: 350, to: 450, barSpacing: 8 });
    expect(renders()).toBe(1);
  });

  it("does not move past the newest candle when dragged left", () => {
    const view: ChartView = { candles, lines: [], panel: null, viewport: newest };
    const { pan } = setup(view);

    pan.execute(newest, -400);

    expect(view.viewport).toEqual(newest);
  });

  it("does nothing without candles", () => {
    const view: ChartView = { candles: [], lines: [], panel: null, viewport: { from: 0, to: 0, barSpacing: 8 } };
    const { pan, renders } = setup(view);

    pan.execute(view.viewport, 400);

    expect(renders()).toBe(0);
  });
});
