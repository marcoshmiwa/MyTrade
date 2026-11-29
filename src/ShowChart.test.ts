import { describe, expect, it } from "vitest";
import type { Candle } from "./candles/Candle";
import { CandleLoadError } from "./candles/CandleLoadError";
import type { ChartState } from "./ChartState";
import type { IFetchCandles } from "./candles/IFetchCandles";
import type { Timeframe } from "./candles/Timeframe";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IReadApiKey } from "./settings/IReadApiKey";
import { ShowChart } from "./ShowChart";
import type { IShowMessage } from "./ui/IShowMessage";
import type { IToggleKeyForm } from "./ui/IToggleKeyForm";

const candles: Candle[] = [{ time: 1795737600, open: 1, high: 2, low: 0.5, close: 1.5 }];

class FakeReadApiKey implements IReadApiKey {
  constructor(private readonly key: string | null) {}
  execute(): string | null {
    return this.key;
  }
}

class FakeFetchCandles implements IFetchCandles {
  keys: string[] = [];
  timeframes: Timeframe[] = [];
  constructor(private readonly failure?: Error) {}
  async execute(apiKey: string, timeframe: Timeframe): Promise<Candle[]> {
    this.keys.push(apiKey);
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

class FakeToggleKeyForm implements IToggleKeyForm {
  visible: boolean[] = [];
  execute(visible: boolean): void {
    this.visible.push(visible);
  }
}

class FakeShowMessage implements IShowMessage {
  texts: string[] = [];
  execute(text: string): void {
    this.texts.push(text);
  }
}

function setup(key: string | null, failure?: Error) {
  const parts = {
    fetchCandles: new FakeFetchCandles(failure),
    drawCandles: new FakeDrawCandles(),
    keyForm: new FakeToggleKeyForm(),
    message: new FakeShowMessage(),
    state: { candles: [], indicators: [], nextId: 1 } as ChartState,
  };
  const showChart = new ShowChart(
    new FakeReadApiKey(key),
    parts.fetchCandles,
    parts.drawCandles,
    parts.keyForm,
    parts.message,
    parts.state,
  );
  return { ...parts, showChart };
}

describe("ShowChart", () => {
  it("hides the key form, fetches candles with the saved key, draws them and clears the message", async () => {
    const { showChart, fetchCandles, drawCandles, keyForm, message } = setup("abc");

    await showChart.execute("1day");

    expect(keyForm.visible).toEqual([false]);
    expect(fetchCandles.keys).toEqual(["abc"]);
    expect(drawCandles.drawn).toEqual([candles]);
    expect(message.texts).toEqual([""]);
  });

  it("stores the loaded candles in the chart state", async () => {
    const { showChart, state } = setup("abc");

    await showChart.execute("1day");

    expect(state.candles).toEqual(candles);
  });

  it("keeps the previous candles in the state when loading fails", async () => {
    const { showChart, state } = setup("abc", new CandleLoadError("network", "x"));
    const previous = [{ time: 1, open: 1, high: 1, low: 1, close: 1 }];
    state.candles = previous;

    await showChart.execute("1day");

    expect(state.candles).toBe(previous);
  });

  it("fetches candles for the requested timeframe", async () => {
    const { showChart, fetchCandles } = setup("abc");

    await showChart.execute("4h");

    expect(fetchCandles.timeframes).toEqual(["4h"]);
  });

  it("shows the key form and does not fetch when no key is saved", async () => {
    const { showChart, fetchCandles, drawCandles, keyForm } = setup(null);

    await showChart.execute("1day");

    expect(keyForm.visible).toEqual([true]);
    expect(fetchCandles.keys).toEqual([]);
    expect(drawCandles.drawn).toEqual([]);
  });

  it("shows the invalid key message and the key form when the key is rejected", async () => {
    const { showChart, drawCandles, keyForm, message } = setup("bad", new CandleLoadError("invalid-key", "x"));

    await showChart.execute("1day");

    expect(message.texts).toEqual(["Invalid API key. Enter a valid Twelve Data key."]);
    expect(keyForm.visible).toEqual([false, true]);
    expect(drawCandles.drawn).toEqual([]);
  });

  it.each(["network", "rate-limit"] as const)(
    "shows a %s message and leaves the drawn candles alone",
    async (reason) => {
      const { showChart, drawCandles, keyForm, message } = setup("abc", new CandleLoadError(reason, "x"));

      await showChart.execute("1day");

      expect(message.texts).toHaveLength(1);
      expect(message.texts[0]).not.toBe("");
      expect(keyForm.visible).toEqual([false]);
      expect(drawCandles.drawn).toEqual([]);
    },
  );
});
