import { describe, expect, it } from "vitest";
import { AddIndicator } from "./AddIndicator";
import type { Candle } from "./candles/Candle";
import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { Indicator } from "./indicators/Indicator";
import type { IRenderIndicatorList } from "./ui/IRenderIndicatorList";

class FakeDrawIndicators implements IDrawIndicators {
  calls: { candles: Candle[]; indicators: Indicator[] }[] = [];
  execute(candles: Candle[], indicators: Indicator[]): void {
    this.calls.push({ candles, indicators: [...indicators] });
  }
}

class FakeRenderIndicatorList implements IRenderIndicatorList {
  calls: Indicator[][] = [];
  execute(indicators: Indicator[]): void {
    this.calls.push([...indicators]);
  }
}

const candles: Candle[] = [{ time: 100, open: 1, high: 1, low: 1, close: 1 }];

function setup() {
  const state: ChartState = { candles, indicators: [{ id: 1, kind: "sma", period: 50 }], nextId: 2 };
  const draw = new FakeDrawIndicators();
  const list = new FakeRenderIndicatorList();
  return { state, draw, list, addIndicator: new AddIndicator(state, draw, list) };
}

describe("AddIndicator", () => {
  it("appends the indicator with a new id and redraws all indicators on the current candles", () => {
    const { state, draw, addIndicator } = setup();

    addIndicator.execute("sma", 20);

    expect(state.indicators).toEqual([
      { id: 1, kind: "sma", period: 50 },
      { id: 2, kind: "sma", period: 20 },
    ]);
    expect(state.nextId).toBe(3);
    expect(draw.calls).toEqual([{ candles, indicators: state.indicators }]);
  });

  it("re-renders the indicator list with all indicators", () => {
    const { state, list, addIndicator } = setup();

    addIndicator.execute("ema", 50);

    expect(list.calls).toEqual([state.indicators]);
  });
});
