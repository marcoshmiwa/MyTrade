import { type IChartApi, LineSeries } from "lightweight-charts";
import { describe, expect, it } from "vitest";
import { DrawIndicators } from "./DrawIndicators";

type FakeSeries = { options: Record<string, unknown>; data: unknown[] };

class FakeChart {
  added: { definition: unknown; series: FakeSeries }[] = [];
  removed: FakeSeries[] = [];
  addSeries(definition: unknown, options: Record<string, unknown>) {
    const series: FakeSeries & { setData(data: unknown[]): void } = {
      options,
      data: [],
      setData(data) {
        this.data = data;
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
});
