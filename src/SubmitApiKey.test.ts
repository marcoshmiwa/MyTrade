import { describe, expect, it } from "vitest";
import type { IShowChart } from "./IShowChart";
import type { ISaveApiKey } from "./settings/ISaveApiKey";
import { SubmitApiKey } from "./SubmitApiKey";

describe("SubmitApiKey", () => {
  it("saves the key and then shows the chart", async () => {
    const calls: string[] = [];
    const saveApiKey: ISaveApiKey = { execute: (key) => void calls.push(`save:${key}`) };
    const showChart: IShowChart = { execute: async () => void calls.push("show") };

    await new SubmitApiKey(saveApiKey, showChart).execute("abc");

    expect(calls).toEqual(["save:abc", "show"]);
  });
});
