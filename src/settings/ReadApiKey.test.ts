import { describe, expect, it } from "vitest";
import { ReadApiKey } from "./ReadApiKey";

function fakeStorage(items: Record<string, string>): Pick<Storage, "getItem"> {
  return { getItem: (key: string) => items[key] ?? null };
}

describe("ReadApiKey", () => {
  it("returns the saved key", () => {
    expect(new ReadApiKey(fakeStorage({ "mytrade.apiKey": "abc" })).execute()).toBe("abc");
  });

  it("returns null when no key is saved", () => {
    expect(new ReadApiKey(fakeStorage({})).execute()).toBeNull();
  });

  it("returns null when the saved key is empty", () => {
    expect(new ReadApiKey(fakeStorage({ "mytrade.apiKey": "" })).execute()).toBeNull();
  });
});
