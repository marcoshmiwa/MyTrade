import { CandlestickSeries, type createChart } from "lightweight-charts";
import { describe, expect, it } from "vitest";
import { createPriceChart } from "./createPriceChart";

describe("createPriceChart", () => {
  it("creates an auto-sized chart showing time of day, with a candlestick series", () => {
    const container = {} as HTMLElement;
    const calls: { container?: unknown; options?: unknown; definition?: unknown } = {};
    const series = { kind: "candles" };
    const chart = {
      addSeries: (definition: unknown) => {
        calls.definition = definition;
        return series;
      },
    };
    const fakeCreateChart = ((target: unknown, options: unknown) => {
      calls.container = target;
      calls.options = options;
      return chart;
    }) as unknown as typeof createChart;

    const result = createPriceChart(fakeCreateChart, container);

    expect(calls.container).toBe(container);
    expect(calls.options).toEqual({ autoSize: true, timeScale: { timeVisible: true } });
    expect(calls.definition).toBe(CandlestickSeries);
    expect(result.chart).toBe(chart);
    expect(result.candleSeries).toBe(series);
  });
});
