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

const okBody = {
  status: "ok",
  values: [{ datetime: "2026-11-27", open: "2655.25", high: "2670", low: "2650.75", close: "2668.40" }],
};

describe("FetchCandles", () => {
  it("requests 500 daily XAU/USD candles, oldest first, in UTC", async () => {
    const http = new FakeHttpGet(okBody);

    await new FetchCandles(http).execute("my-key");

    const url = new URL(http.urls[0]);
    expect(url.origin + url.pathname).toBe("https://api.twelvedata.com/time_series");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      symbol: "XAU/USD",
      interval: "1day",
      outputsize: "500",
      order: "asc",
      timezone: "UTC",
      apikey: "my-key",
    });
  });

  it("URL-encodes the API key", async () => {
    const http = new FakeHttpGet(okBody);

    await new FetchCandles(http).execute("a&b=c");

    expect(http.urls[0]).toContain("apikey=a%26b%3Dc");
  });

  it("returns the parsed candles", async () => {
    const candles = await new FetchCandles(new FakeHttpGet(okBody)).execute("my-key");

    expect(candles).toEqual([
      { time: Date.UTC(2026, 10, 27) / 1000, open: 2655.25, high: 2670, low: 2650.75, close: 2668.4 },
    ]);
  });
});
