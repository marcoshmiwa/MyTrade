import type { Candle } from "../candles/Candle";
import type { Calculate } from "../indicators/Calculate";
import type { Indicator } from "../indicators/Indicator";
import type { IndicatorKind } from "../indicators/IndicatorKind";
import { indicatorLabel } from "../indicators/indicatorLabel";
import { indicatorLayouts } from "../indicators/indicatorLayouts";
import type { ChartLine } from "./ChartLine";
import type { ChartView } from "./ChartView";
import type { IDrawIndicators } from "./IDrawIndicators";
import { indicatorPalette } from "./indicatorPalette";
import type { IRenderChart } from "./IRenderChart";

export class DrawChartIndicators implements IDrawIndicators {
  constructor(
    private readonly view: ChartView,
    private readonly calculators: Record<IndicatorKind, Calculate>,
    private readonly renderChart: IRenderChart,
  ) {}

  execute(candles: Candle[], indicators: Indicator[]): void {
    const closes = candles.map((candle) => candle.close);
    const toLine = (indicator: Indicator): ChartLine => ({
      label: indicatorLabel(indicator),
      color: indicatorPalette[(indicator.id - 1) % indicatorPalette.length],
      values: this.calculators[indicator.kind](closes, indicator.period),
    });
    const inPanel = indicators.filter((indicator) => indicatorLayouts[indicator.kind].pane === 1);
    const panelLayout = inPanel.length > 0 ? indicatorLayouts[inPanel[0].kind] : null;
    this.view.lines = indicators.filter((indicator) => indicatorLayouts[indicator.kind].pane === 0).map(toLine);
    this.view.panel =
      panelLayout?.range === undefined
        ? null
        : { lines: inPanel.map(toLine), range: panelLayout.range, guides: panelLayout.guides };
    this.renderChart.execute();
  }
}
