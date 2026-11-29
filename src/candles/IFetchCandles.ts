import type { Candle } from "./Candle";

export interface IFetchCandles {
  execute(apiKey: string): Promise<Candle[]>;
}
