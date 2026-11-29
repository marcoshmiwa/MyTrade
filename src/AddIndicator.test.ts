import { describe, expect, it } from "vitest";
import { AddIndicator } from "./AddIndicator";
import type { Candle } from "./candles/Candle";
import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { Indicator } from "./indicators/Indicator";
import type { IRenderIndicatorList } from "./ui/IRenderIndicatorList";
import type { IShowMessage } from "./ui/IShowMessage";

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

class FakeShowMessage implements IShowMessage {
  texts: string[] = [];
  execute(text: string): void {
    this.texts.push(text);
  }
}

const candles: Candle[] = Array.from({ length: 60 }, (_, i) => ({ time: i, open: 1, high: 1, low: 1, close: 1 }));

function setup() {
  const state: ChartState = { candles, indicators: [{ id: 1, kind: "sma", period: 50 }], nextId: 2 };
  const draw = new FakeDrawIndicators();
  const list = new FakeRenderIndicatorList();
  const message = new FakeShowMessage();
  return { state, draw, list, message, addIndicator: new AddIndicator(state, draw, list, message) };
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

  it("re-renders the indicator list with all indicators and clears the message", () => {
    const { state, list, message, addIndicator } = setup();

    addIndicator.execute("ema", 50);

    expect(list.calls).toEqual([state.indicators]);
    expect(message.texts).toEqual([""]);
  });

  it.each([0, 61])("shows a message and adds nothing for period %s", (period) => {
    const { state, draw, list, message, addIndicator } = setup();

    addIndicator.execute("sma", period);

    expect(message.texts).toEqual(["Period must be a whole number from 1 to 60."]);
    expect(state.indicators).toEqual([{ id: 1, kind: "sma", period: 50 }]);
    expect(state.nextId).toBe(2);
    expect(draw.calls).toEqual([]);
    expect(list.calls).toEqual([]);
  });
});
