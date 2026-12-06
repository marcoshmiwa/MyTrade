import { describe, expect, it } from "vitest";
import type { ChartView } from "./ChartView";
import { ResizeChart } from "./ResizeChart";

const candles = Array.from({ length: 500 }, (_, i) => ({ time: i, open: 1, high: 2, low: 0, close: 1 }));

function setup() {
  const canvas = { width: 300, height: 150, style: { width: "", height: "" } };
  const transforms: number[][] = [];
  const context = { setTransform: (...args: number[]) => void transforms.push(args) } as unknown as Pick<CanvasRenderingContext2D, "setTransform">;
  const size = { width: 0, height: 0 };
  const view: ChartView = { candles, lines: [], panel: null, viewport: { from: 400, to: 500, barSpacing: 8 } };
  let renders = 0;
  const resize = new ResizeChart(canvas, context, size, view, { execute: () => void renders++ });
  return { canvas, transforms, size, view, resize, renders: () => renders };
}

describe("ResizeChart", () => {
  it("gives the canvas twice the pixels at pixel ratio 2, keeping its on-screen size", () => {
    const { canvas, transforms, resize } = setup();

    resize.execute(870, 400, 2);

    expect([canvas.width, canvas.height]).toEqual([1740, 800]);
    expect(canvas.style).toEqual({ width: "870px", height: "400px" });
    expect(transforms).toEqual([[2, 0, 0, 2, 0, 0]]);
  });

  it("stores the new on-screen size for the other chart classes", () => {
    const { size, resize } = setup();

    resize.execute(870, 400, 1.5);

    expect(size).toEqual({ width: 870, height: 400 });
  });

  it("shows more candles in a wider chart with the same newest candle, then renders once", () => {
    const { view, resize, renders } = setup();

    resize.execute(1670, 400, 1);

    expect(view.viewport).toEqual({ from: 300, to: 500, barSpacing: 8 });
    expect(renders()).toBe(1);
  });
});
