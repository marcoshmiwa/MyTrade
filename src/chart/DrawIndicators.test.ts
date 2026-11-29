import { type AutoscaleInfo, type IChartApi, LineSeries } from "lightweight-charts";
import { describe, expect, it } from "vitest";
import { DrawIndicators } from "./DrawIndicators";

type FakeSeries = {
  options: Record<string, unknown>;
  pane: number | undefined;
  data: unknown[];
  priceLines: { price: number }[];
  scaleOptions: unknown[];
};

class FakeChart {
  added: { definition: unknown; series: FakeSeries }[] = [];
  removed: FakeSeries[] = [];
  addSeries(definition: unknown, options: Record<string, unknown>, pane?: number) {
    const series: FakeSeries & {
      setData(data: unknown[]): void;
      createPriceLine(line: { price: number }): void;
      priceScale(): { applyOptions(options: unknown): void };
    } = {
      options,
      pane,
      data: [],
      priceLines: [],
      scaleOptions: [],
      priceScale() {
        return { applyOptions: (scaleOptions: unknown) => void this.scaleOptions.push(scaleOptions) };
      },
      setData(data) {
        this.data = data;
      },
      createPriceLine(line) {
        this.priceLines.push(line);
      },
    };
    this.added.push({ definition, series });
    return series;
  }
  removeSeries(series: FakeSeries) {
    this.removed.push(series);
  }
}

const candles = [100, 200, 300].map((time, i) => ({ time, open: 1, high: 1, low: 1, close: i + 1 }));
const lastTwoSum = (closes: number[]) => closes.map((c, i) => (i === 0 ? null : c + closes[i - 1]));

function setup() {
  const chart = new FakeChart();
  const draw = new DrawIndicators(chart as unknown as Pick<IChartApi, "addSeries" | "removeSeries">, {
    sma: lastTwoSum,
    ema: lastTwoSum,
    rsi: lastTwoSum,
  });
  return { chart, draw };
}

describe("DrawIndicators", () => {
  it("adds one labelled line series per indicator with its calculated data", () => {
    const { chart, draw } = setup();

    draw.execute(candles, [{ id: 1, kind: "sma", period: 2 }]);

    expect(chart.added).toHaveLength(1);
    expect(chart.added[0].definition).toBe(LineSeries);
    expect(chart.added[0].series.options.title).toBe("SMA 2");
    expect(chart.added[0].series.data).toEqual([
      { time: 200, value: 3 },
      { time: 300, value: 5 },
    ]);
  });

  it("gives each indicator its own colour", () => {
    const { chart, draw } = setup();

    draw.execute(candles, [
      { id: 1, kind: "sma", period: 2 },
      { id: 2, kind: "sma", period: 3 },
    ]);

    expect(chart.added[0].series.options.color).not.toBe(chart.added[1].series.options.color);
  });

  it("keeps an indicator's colour when an earlier one is removed", () => {
    const { chart, draw } = setup();
    const ema = { id: 2, kind: "ema" as const, period: 50 };
    draw.execute(candles, [{ id: 1, kind: "sma", period: 20 }, ema]);
    const colourBefore = chart.added[1].series.options.color;

    draw.execute(candles, [ema]);

    expect(chart.added[2].series.options.color).toBe(colourBefore);
  });

  it("removes the series it drew before on the next run", () => {
    const { chart, draw } = setup();
    draw.execute(candles, [{ id: 1, kind: "sma", period: 2 }]);
    const first = chart.added[0].series;

    draw.execute(candles, []);

    expect(chart.removed).toEqual([first]);
    expect(chart.added).toHaveLength(1);
  });

  it("draws RSI in the panel below with a fixed 0-100 scale and guide lines at 30 and 70", () => {
    const { chart, draw } = setup();

    draw.execute(candles, [{ id: 1, kind: "rsi", period: 14 }]);

    const rsi = chart.added[0].series;
    const provider = rsi.options.autoscaleInfoProvider as () => AutoscaleInfo;
    expect(rsi.pane).toBe(1);
    expect(provider().priceRange).toEqual({ minValue: 0, maxValue: 100 });
    expect(rsi.priceLines.map((line) => line.price)).toEqual([30, 70]);
  });

  it("trims the padding around a fixed-range panel", () => {
    const { chart, draw } = setup();

    draw.execute(candles, [{ id: 1, kind: "rsi", period: 14 }]);

    expect(chart.added[0].series.scaleOptions).toEqual([{ scaleMargins: { top: 0.05, bottom: 0.05 } }]);
  });

  it("removes the RSI series and draws nothing below the price when RSI is removed", () => {
    const { chart, draw } = setup();
    const sma = { id: 1, kind: "sma" as const, period: 2 };
    draw.execute(candles, [sma, { id: 2, kind: "rsi", period: 14 }]);
    const rsi = chart.added[1].series;

    draw.execute(candles, [sma]);

    expect(chart.removed).toContain(rsi);
    expect(chart.added.slice(2).map((entry) => entry.series.pane)).toEqual([0]);
  });

  it("keeps moving averages on the price pane without guide lines or a fixed scale", () => {
    const { chart, draw } = setup();

    draw.execute(candles, [{ id: 1, kind: "sma", period: 2 }]);

    const sma = chart.added[0].series;
    expect(sma.pane).toBe(0);
    expect(sma.options.autoscaleInfoProvider).toBeUndefined();
    expect(sma.priceLines).toEqual([]);
    expect(sma.scaleOptions).toEqual([]);
  });
});
