import { describe, expect, it } from "vitest";
import type { IShowChart } from "./IShowChart";
import type { ISaveApiKey } from "./settings/ISaveApiKey";
import { SubmitApiKey } from "./SubmitApiKey";

describe("SubmitApiKey", () => {
  it("saves the key and then shows the chart for the timeframe", async () => {
    const calls: string[] = [];
    const saveApiKey: ISaveApiKey = { execute: (key) => void calls.push(`save:${key}`) };
    const showChart: IShowChart = { execute: async (timeframe) => void calls.push(`show:${timeframe}`) };

    await new SubmitApiKey(saveApiKey, showChart).execute("abc", "4h");

    expect(calls).toEqual(["save:abc", "show:4h"]);
  });
});
