import { describe, expect, it } from "vitest";
import type { Candle } from "./candles/Candle";
import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { Indicator } from "./indicators/Indicator";
import { RemoveIndicator } from "./RemoveIndicator";
import type { IRenderIndicatorList } from "./ui/IRenderIndicatorList";

const candles: Candle[] = [{ time: 100, open: 1, high: 1, low: 1, close: 1 }];
const sma: Indicator = { id: 1, kind: "sma", period: 20 };
const ema: Indicator = { id: 2, kind: "ema", period: 50 };

describe("RemoveIndicator", () => {
  it("removes only that indicator and redraws and re-lists the rest", () => {
    const state: ChartState = { candles, indicators: [sma, ema], nextId: 3 };
    const drawn: { candles: Candle[]; indicators: Indicator[] }[] = [];
    const listed: Indicator[][] = [];
    const draw: IDrawIndicators = { execute: (c, i) => void drawn.push({ candles: c, indicators: i }) };
    const list: IRenderIndicatorList = { execute: (i) => void listed.push(i) };

    new RemoveIndicator(state, draw, list).execute(1);

    expect(state.indicators).toEqual([{ id: 2, kind: "ema", period: 50 }]);
    expect(drawn).toEqual([{ candles, indicators: [ema] }]);
    expect(listed).toEqual([[ema]]);
  });

  it("leaves the indicators alone for an unknown id", () => {
    const state: ChartState = { candles, indicators: [sma, ema], nextId: 3 };
    const draw: IDrawIndicators = { execute: () => {} };
    const list: IRenderIndicatorList = { execute: () => {} };

    new RemoveIndicator(state, draw, list).execute(99);

    expect(state.indicators).toEqual([sma, ema]);
  });
});
