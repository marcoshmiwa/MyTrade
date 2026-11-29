import { type IChartApi, type ISeriesApi, LineSeries } from "lightweight-charts";
import type { Candle } from "../candles/Candle";
import type { Calculate } from "../indicators/Calculate";
import type { Indicator } from "../indicators/Indicator";
import type { IndicatorKind } from "../indicators/IndicatorKind";
import { indicatorLabel } from "../indicators/indicatorLabel";
import type { IDrawIndicators } from "./IDrawIndicators";
import { toLineData } from "./toLineData";

const PALETTE = ["#2962FF", "#FF6D00", "#8E24AA", "#00897B", "#C2185B"];

export class DrawIndicators implements IDrawIndicators {
  private drawn: ISeriesApi<"Line">[] = [];

  constructor(
    private readonly chart: Pick<IChartApi, "addSeries" | "removeSeries">,
    private readonly calculators: Record<IndicatorKind, Calculate>,
  ) {}

  execute(candles: Candle[], indicators: Indicator[]): void {
    this.drawn.forEach((series) => this.chart.removeSeries(series));
    const closes = candles.map((candle) => candle.close);
    this.drawn = indicators.map((indicator) => {
      const series = this.chart.addSeries(LineSeries, {
        color: PALETTE[(indicator.id - 1) % PALETTE.length],
        lineWidth: 2,
        title: indicatorLabel(indicator),
        priceLineVisible: false,
      });
      series.setData(toLineData(candles, this.calculators[indicator.kind](closes, indicator.period)));
      return series;
    });
  }
}
