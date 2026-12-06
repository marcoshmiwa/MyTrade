import { binanceIntervals } from "./binanceIntervals";
import type { Candle } from "./Candle";
import type { IFetchCandles } from "./IFetchCandles";
import type { IHttpGet } from "./IHttpGet";
import type { KlinesResponse } from "./KlinesResponse";
import { parseKlines } from "./parseKlines";
import type { Timeframe } from "./Timeframe";

export class FetchCandles implements IFetchCandles {
  constructor(private readonly http: IHttpGet) {}

  async execute(timeframe: Timeframe): Promise<Candle[]> {
    const params = new URLSearchParams({ symbol: "PAXGUSDT", interval: binanceIntervals[timeframe], limit: "500" });
    const body = await this.http.execute(`https://data-api.binance.vision/api/v3/klines?${params}`);
    return parseKlines(body as KlinesResponse);
  }
}
