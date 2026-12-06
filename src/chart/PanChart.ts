import { chartLayout } from "./chartLayout";
import type { ChartView } from "./ChartView";
import type { IPanChart } from "./IPanChart";
import type { IRenderChart } from "./IRenderChart";
import { panViewport } from "./panViewport";
import type { Viewport } from "./Viewport";

export class PanChart implements IPanChart {
  constructor(
    private readonly canvas: { width: number },
    private readonly view: ChartView,
    private readonly renderChart: IRenderChart,
  ) {}

  execute(startViewport: Viewport, deltaX: number): void {
    if (this.view.candles.length === 0) {
      return;
    }
    const plotWidth = this.canvas.width - chartLayout.priceAxisWidth;
    const shiftBars = Math.round(deltaX / startViewport.barSpacing);
    this.view.viewport = panViewport(startViewport, this.view.candles.length, plotWidth, shiftBars);
    this.renderChart.execute();
  }
}
