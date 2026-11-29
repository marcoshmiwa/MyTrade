import { describe, expect, it } from "vitest";
import type { Candle } from "./candles/Candle";
import type { IFetchCandles } from "./candles/IFetchCandles";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IReadApiKey } from "./settings/IReadApiKey";
import { ShowChart } from "./ShowChart";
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
  async execute(apiKey: string): Promise<Candle[]> {
    this.keys.push(apiKey);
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

describe("ShowChart", () => {
  it("hides the key form, fetches candles with the saved key and draws them", async () => {
    const fetchCandles = new FakeFetchCandles();
    const drawCandles = new FakeDrawCandles();
    const keyForm = new FakeToggleKeyForm();

    await new ShowChart(new FakeReadApiKey("abc"), fetchCandles, drawCandles, keyForm).execute();

    expect(keyForm.visible).toEqual([false]);
    expect(fetchCandles.keys).toEqual(["abc"]);
    expect(drawCandles.drawn).toEqual([candles]);
  });

  it("shows the key form and does not fetch when no key is saved", async () => {
    const fetchCandles = new FakeFetchCandles();
    const drawCandles = new FakeDrawCandles();
    const keyForm = new FakeToggleKeyForm();

    await new ShowChart(new FakeReadApiKey(null), fetchCandles, drawCandles, keyForm).execute();

    expect(keyForm.visible).toEqual([true]);
    expect(fetchCandles.keys).toEqual([]);
    expect(drawCandles.drawn).toEqual([]);
  });
});
