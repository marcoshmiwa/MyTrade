import type { IChartApi, ISeriesApi } from "lightweight-charts";

export type PriceChart = {
  chart: IChartApi;
  candleSeries: ISeriesApi<"Candlestick">;
};
