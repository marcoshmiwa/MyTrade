import { chartLayout } from "./chartLayout";
import type { ChartView } from "./ChartView";
import type { IRenderChart } from "./IRenderChart";
import type { IResizeChart } from "./IResizeChart";
import { panViewport } from "./panViewport";

export class ResizeChart implements IResizeChart {
  constructor(
    private readonly canvas: { width: number; height: number; style: { width: string; height: string } },
    private readonly context: Pick<CanvasRenderingContext2D, "setTransform">,
    private readonly size: { width: number; height: number },
    private readonly view: ChartView,
    private readonly renderChart: IRenderChart,
  ) {}

  execute(width: number, height: number, pixelRatio: number): void {
    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    this.size.width = width;
    this.size.height = height;
    this.view.viewport = panViewport(this.view.viewport, this.view.candles.length, width - chartLayout.priceAxisWidth, 0);
    this.renderChart.execute();
  }
}
