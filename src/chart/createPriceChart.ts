import { CandlestickSeries, type createChart } from "lightweight-charts";
import type { PriceChart } from "./PriceChart";

export function createPriceChart(createChartFn: typeof createChart, container: HTMLElement): PriceChart {
  const chart = createChartFn(container, { autoSize: true, timeScale: { timeVisible: true } });
  const candleSeries = chart.addSeries(CandlestickSeries);
  return { chart, candleSeries };
}
