import { chartLayout } from "./chartLayout";
import type { ChartView } from "./ChartView";
import type { IRenderChart } from "./IRenderChart";
import type { IZoomChart } from "./IZoomChart";
import { zoomViewport } from "./zoomViewport";

export class ZoomChart implements IZoomChart {
  constructor(
    private readonly canvas: { width: number; height: number },
    private readonly view: ChartView,
    private readonly renderChart: IRenderChart,
  ) {}

  execute(anchorX: number, zoomIn: boolean): void {
    if (this.view.candles.length === 0) {
      return;
    }
    const plot = {
      left: 0,
      top: 0,
      width: this.canvas.width - chartLayout.priceAxisWidth,
      height: this.canvas.height - chartLayout.timeAxisHeight,
    };
    this.view.viewport = zoomViewport(this.view.viewport, this.view.candles.length, plot, anchorX, zoomIn ? 1.1 : 1 / 1.1);
    this.renderChart.execute();
  }
}
