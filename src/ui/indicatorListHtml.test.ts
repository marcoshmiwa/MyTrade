import { describe, expect, it } from "vitest";
import { indicatorListHtml } from "./indicatorListHtml";

describe("indicatorListHtml", () => {
  it("lists each indicator with a remove button carrying its id", () => {
    const html = indicatorListHtml([
      { id: 3, kind: "sma", period: 20 },
      { id: 7, kind: "ema", period: 50 },
    ]);

    expect(html).toBe(
      '<li>SMA 20 <button type="button" data-remove="3" aria-label="Remove SMA 20">✕</button></li>' +
        '<li>EMA 50 <button type="button" data-remove="7" aria-label="Remove EMA 50">✕</button></li>',
    );
  });

  it("returns an empty string when there are no indicators", () => {
    expect(indicatorListHtml([])).toBe("");
  });
});
