import type { Candle } from "./Candle";
import type { Timeframe } from "./Timeframe";

export interface IFetchCandles {
  execute(apiKey: string, timeframe: Timeframe): Promise<Candle[]>;
}
