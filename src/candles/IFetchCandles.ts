import type { Candle } from "./Candle";
import type { Timeframe } from "./Timeframe";

export interface IFetchCandles {
  execute(timeframe: Timeframe): Promise<Candle[]>;
}
