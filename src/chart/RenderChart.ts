import type { ChartView } from "./ChartView";
import { chartShapes } from "./chartShapes";
import type { IPaintShapes } from "./IPaintShapes";
import type { IRenderChart } from "./IRenderChart";

export class RenderChart implements IRenderChart {
  constructor(
    private readonly canvas: { width: number; height: number },
    private readonly paintShapes: IPaintShapes,
    private readonly view: ChartView,
  ) {}

  execute(): void {
    const { width, height } = this.canvas;
    this.paintShapes.execute(chartShapes(this.view.candles, this.view.lines, this.view.panel, this.view.viewport, { width, height }), width, height);
  }
}
