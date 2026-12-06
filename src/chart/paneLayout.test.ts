import { describe, expect, it } from "vitest";
import { paneLayout } from "./paneLayout";

const size = { width: 870, height: 428 };

describe("paneLayout", () => {
  it("gives the price all the height above the time axis when there is no panel", () => {
    expect(paneLayout(size, false)).toEqual({ price: { left: 0, top: 0, width: 800, height: 400 }, panel: null });
  });

  it("splits 75% price and 25% panel right below it, both above the time axis", () => {
    expect(paneLayout(size, true)).toEqual({
      price: { left: 0, top: 0, width: 800, height: 300 },
      panel: { left: 0, top: 300, width: 800, height: 100 },
    });
  });
});
