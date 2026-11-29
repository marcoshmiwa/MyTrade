import type { Candle } from "../candles/Candle";

export interface IDrawCandles {
  execute(candles: Candle[]): void;
}
