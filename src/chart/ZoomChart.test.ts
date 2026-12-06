import { describe, expect, it } from "vitest";
import type { ChartView } from "./ChartView";
import { ZoomChart } from "./ZoomChart";

const candles = Array.from({ length: 500 }, (_, i) => ({ time: i, open: 1, high: 2, low: 0, close: 1 }));
const canvas = { width: 870, height: 428 };

function setup(view: ChartView) {
  let renders = 0;
  const zoom = new ZoomChart(canvas, view, { execute: () => void renders++ });
  return { zoom, renders: () => renders };
}

describe("ZoomChart", () => {
  it("narrows the viewport when zooming in, then renders", () => {
    const view: ChartView = { candles, lines: [], panel: null, viewport: { from: 400, to: 500, barSpacing: 8 } };
    const { zoom, renders } = setup(view);

    zoom.execute(400, true);

    expect(view.viewport.to - view.viewport.from).toBeLessThan(100);
    expect(renders()).toBe(1);
  });

  it("widens the viewport when zooming out", () => {
    const view: ChartView = { candles, lines: [], panel: null, viewport: { from: 400, to: 500, barSpacing: 8 } };
    const { zoom } = setup(view);

    zoom.execute(400, false);

    expect(view.viewport.to - view.viewport.from).toBeGreaterThan(100);
  });

  it("does nothing without candles", () => {
    const view: ChartView = { candles: [], lines: [], panel: null, viewport: { from: 0, to: 0, barSpacing: 8 } };
    const { zoom, renders } = setup(view);

    zoom.execute(400, true);

    expect(view.viewport).toEqual({ from: 0, to: 0, barSpacing: 8 });
    expect(renders()).toBe(0);
  });
});
