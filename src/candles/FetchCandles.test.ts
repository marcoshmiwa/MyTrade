import { describe, expect, it } from "vitest";
import { FetchCandles } from "./FetchCandles";
import type { IHttpGet } from "./IHttpGet";

class FakeHttpGet implements IHttpGet {
  urls: string[] = [];
  constructor(private readonly body: unknown) {}
  async execute(url: string): Promise<unknown> {
    this.urls.push(url);
    return this.body;
  }
}

const rows = [[1796515200000, "3753.94000000", "3765.28000000", "3751.83000000", "3760.63000000", "2053.3", 1796601599999]];

describe("FetchCandles", () => {
  it("requests 500 PAXG/USDT daily candles from Binance with no key", async () => {
    const http = new FakeHttpGet(rows);

    await new FetchCandles(http).execute("1day");

    const url = new URL(http.urls[0]);
    expect(url.origin + url.pathname).toBe("https://data-api.binance.vision/api/v3/klines");
    expect(Object.fromEntries(url.searchParams)).toEqual({ symbol: "PAXGUSDT", interval: "1d", limit: "500" });
  });

  it.each([
    ["1h", "1h"],
    ["4h", "4h"],
    ["1week", "1w"],
  ] as const)("sends %s as Binance interval %s", async (timeframe, interval) => {
    const http = new FakeHttpGet(rows);

    await new FetchCandles(http).execute(timeframe);

    expect(new URL(http.urls[0]).searchParams.get("interval")).toBe(interval);
  });

  it("returns the parsed candles", async () => {
    const candles = await new FetchCandles(new FakeHttpGet(rows)).execute("1day");

    expect(candles).toEqual([{ time: 1796515200, open: 3753.94, high: 3765.28, low: 3751.83, close: 3760.63 }]);
  });
});
