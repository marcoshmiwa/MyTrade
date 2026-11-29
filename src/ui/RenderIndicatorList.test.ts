import { describe, expect, it } from "vitest";
import { indicatorListHtml } from "./indicatorListHtml";
import { RenderIndicatorList } from "./RenderIndicatorList";

describe("RenderIndicatorList", () => {
  it("puts the indicator list HTML into the list element", () => {
    const list = { innerHTML: "old" };
    const indicators = [{ id: 1, kind: "sma" as const, period: 20 }];

    new RenderIndicatorList(list).execute(indicators);

    expect(list.innerHTML).toBe(indicatorListHtml(indicators));
  });
});
