import { describe, expect, it } from "vitest";
import type { Candle } from "./candles/Candle";
import { CandleLoadError } from "./candles/CandleLoadError";
import type { ChartState } from "./ChartState";
import type { IFetchCandles } from "./candles/IFetchCandles";
import type { Timeframe } from "./candles/Timeframe";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { Indicator } from "./indicators/Indicator";
import { ShowChart } from "./ShowChart";
import type { IShowMessage } from "./ui/IShowMessage";

const candles: Candle[] = [{ time: 1796515200, open: 1, high: 2, low: 0.5, close: 1.5 }];

class FakeFetchCandles implements IFetchCandles {
  timeframes: Timeframe[] = [];
  constructor(private readonly failure?: Error) {}
  async execute(timeframe: Timeframe): Promise<Candle[]> {
    this.timeframes.push(timeframe);
    if (this.failure) throw this.failure;
    return candles;
  }
}

class FakeDrawCandles implements IDrawCandles {
  drawn: Candle[][] = [];
  execute(data: Candle[]): void {
    this.drawn.push(data);
  }
}

class FakeDrawIndicators implements IDrawIndicators {
  calls: { candles: Candle[]; indicators: Indicator[] }[] = [];
  execute(data: Candle[], indicators: Indicator[]): void {
    this.calls.push({ candles: data, indicators });
  }
}

class FakeShowMessage implements IShowMessage {
  texts: string[] = [];
  execute(text: string): void {
    this.texts.push(text);
  }
}

function setup(failure?: Error) {
  const parts = {
    fetchCandles: new FakeFetchCandles(failure),
    drawCandles: new FakeDrawCandles(),
    message: new FakeShowMessage(),
    state: { candles: [], indicators: [{ id: 1, kind: "sma", period: 20 }], nextId: 2 } as ChartState,
    drawIndicators: new FakeDrawIndicators(),
  };
  const showChart = new ShowChart(parts.fetchCandles, parts.drawCandles, parts.message, parts.state, parts.drawIndicators);
  return { ...parts, showChart };
}

describe("ShowChart", () => {
  it("fetches candles without a key, draws them and clears the message", async () => {
    const { showChart, fetchCandles, drawCandles, message } = setup();

    await showChart.execute("1day");

    expect(fetchCandles.timeframes).toEqual(["1day"]);
    expect(drawCandles.drawn).toEqual([candles]);
    expect(message.texts).toEqual([""]);
  });

  it("stores the loaded candles in the chart state", async () => {
    const { showChart, state } = setup();

    await showChart.execute("1day");

    expect(state.candles).toEqual(candles);
  });

  it("redraws the active indicators on the newly loaded candles", async () => {
    const { showChart, drawIndicators, state } = setup();

    await showChart.execute("1h");

    expect(drawIndicators.calls).toEqual([{ candles, indicators: state.indicators }]);
  });

  it("fetches candles for the requested timeframe", async () => {
    const { showChart, fetchCandles } = setup();

    await showChart.execute("4h");

    expect(fetchCandles.timeframes).toEqual(["4h"]);
  });

  it.each(["network", "rate-limit", "provider"] as const)(
    "shows a %s message and leaves the drawn candles and indicators alone",
    async (reason) => {
      const { showChart, drawCandles, drawIndicators, message } = setup(new CandleLoadError(reason, "x"));

      await showChart.execute("1day");

      expect(message.texts).toHaveLength(1);
      expect(message.texts[0]).not.toBe("");
      expect(drawCandles.drawn).toEqual([]);
      expect(drawIndicators.calls).toEqual([]);
    },
  );

  it("keeps the previous candles in the state when loading fails", async () => {
    const { showChart, state } = setup(new CandleLoadError("network", "x"));
    const previous = [{ time: 1, open: 1, high: 1, low: 1, close: 1 }];
    state.candles = previous;

    await showChart.execute("1day");

    expect(state.candles).toBe(previous);
  });
});
