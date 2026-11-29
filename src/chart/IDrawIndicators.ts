import type { Candle } from "../candles/Candle";
import type { Indicator } from "../indicators/Indicator";

export interface IDrawIndicators {
  execute(candles: Candle[], indicators: Indicator[]): void;
}
