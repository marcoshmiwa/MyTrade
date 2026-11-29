import type { Candle } from "./candles/Candle";
import type { Indicator } from "./indicators/Indicator";

export type ChartState = {
  candles: Candle[];
  indicators: Indicator[];
  nextId: number;
};
