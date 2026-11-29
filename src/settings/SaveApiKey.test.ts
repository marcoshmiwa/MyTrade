import { describe, expect, it } from "vitest";
import { SaveApiKey } from "./SaveApiKey";

describe("SaveApiKey", () => {
  it("stores the trimmed key under mytrade.apiKey", () => {
    const items: Record<string, string> = {};
    const storage = { setItem: (key: string, value: string) => void (items[key] = value) };

    new SaveApiKey(storage).execute("  abc123 \n");

    expect(items).toEqual({ "mytrade.apiKey": "abc123" });
  });
});
