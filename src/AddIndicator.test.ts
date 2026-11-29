import { describe, expect, it } from "vitest";
import { AddIndicator } from "./AddIndicator";
import type { Candle } from "./candles/Candle";
import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { Indicator } from "./indicators/Indicator";

class FakeDrawIndicators implements IDrawIndicators {
  calls: { candles: Candle[]; indicators: Indicator[] }[] = [];
  execute(candles: Candle[], indicators: Indicator[]): void {
    this.calls.push({ candles, indicators: [...indicators] });
  }
}

const candles: Candle[] = [{ time: 100, open: 1, high: 1, low: 1, close: 1 }];

describe("AddIndicator", () => {
  it("appends the indicator with a new id and redraws all indicators on the current candles", () => {
    const state: ChartState = { candles, indicators: [{ id: 1, kind: "sma", period: 50 }], nextId: 2 };
    const draw = new FakeDrawIndicators();

    new AddIndicator(state, draw).execute("sma", 20);

    expect(state.indicators).toEqual([
      { id: 1, kind: "sma", period: 50 },
      { id: 2, kind: "sma", period: 20 },
    ]);
    expect(state.nextId).toBe(3);
    expect(draw.calls).toEqual([{ candles, indicators: state.indicators }]);
  });
});
