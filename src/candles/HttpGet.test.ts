import { describe, expect, it } from "vitest";
import { HttpGet } from "./HttpGet";

function fakeFetch(status: number, body: unknown, calls: string[]): typeof fetch {
  return (async (url: string) => {
    calls.push(url);
    return new Response(JSON.stringify(body), { status });
  }) as typeof fetch;
}

describe("HttpGet", () => {
  it("returns the JSON body of a 200 response", async () => {
    const calls: string[] = [];
    const body = { status: "ok", values: [] };

    const result = await new HttpGet(fakeFetch(200, body, calls)).execute("https://example.test/a");

    expect(result).toEqual(body);
    expect(calls).toEqual(["https://example.test/a"]);
  });

  it("returns the JSON body of an error response too", async () => {
    const body = { status: "error", code: 401, message: "bad key" };

    const result = await new HttpGet(fakeFetch(401, body, [])).execute("https://example.test/a");

    expect(result).toEqual(body);
  });

  it("turns a rejected fetch into a network error", async () => {
    const failingFetch = (async () => {
      throw new TypeError("Failed to fetch");
    }) as typeof fetch;

    await expect(new HttpGet(failingFetch).execute("https://example.test/a")).rejects.toMatchObject({
      name: "CandleLoadError",
      reason: "network",
    });
  });

  it("turns an unreadable body into a network error", async () => {
    const htmlFetch = (async () => new Response("<html>bad gateway</html>", { status: 502 })) as typeof fetch;

    await expect(new HttpGet(htmlFetch).execute("https://example.test/a")).rejects.toMatchObject({
      reason: "network",
    });
  });
});
