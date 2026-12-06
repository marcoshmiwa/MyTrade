import type { Candle } from "../candles/Candle";
import { chartLayout } from "./chartLayout";
import type { ChartView } from "./ChartView";
import type { IDrawCandles } from "./IDrawCandles";
import type { IRenderChart } from "./IRenderChart";
import { initialViewport } from "./initialViewport";

export class DrawChartCandles implements IDrawCandles {
  constructor(
    private readonly canvas: { width: number },
    private readonly view: ChartView,
    private readonly renderChart: IRenderChart,
  ) {}

  execute(candles: Candle[]): void {
    this.view.candles = candles;
    this.view.viewport = initialViewport(candles.length, this.canvas.width - chartLayout.priceAxisWidth);
    this.renderChart.execute();
  }
}
