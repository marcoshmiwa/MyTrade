import type { Candle } from "./Candle";
import type { IFetchCandles } from "./IFetchCandles";
import type { IHttpGet } from "./IHttpGet";
import type { Timeframe } from "./Timeframe";
import type { TimeSeriesResponse } from "./TimeSeriesResponse";
import { parseTimeSeries } from "./parseTimeSeries";

export class FetchCandles implements IFetchCandles {
  constructor(private readonly http: IHttpGet) {}

  async execute(apiKey: string, timeframe: Timeframe): Promise<Candle[]> {
    const params = new URLSearchParams({
      symbol: "XAU/USD",
      interval: timeframe,
      outputsize: "500",
      order: "asc",
      timezone: "UTC",
      apikey: apiKey,
    });
    const body = await this.http.execute(`https://api.twelvedata.com/time_series?${params}`);
    return parseTimeSeries(body as TimeSeriesResponse);
  }
}
