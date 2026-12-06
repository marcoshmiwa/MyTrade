import { describe, expect, it } from "vitest";
import { timeTicks } from "./timeTicks";

const start = Date.parse("2026-09-01T00:00:00Z") / 1000;
const series = (count: number, step: number) =>
  Array.from({ length: count }, (_, i) => ({ time: start + i * step, open: 1, high: 1, low: 1, close: 1 }));
const plot = { left: 0, top: 0, width: 800, height: 400 };

describe("timeTicks", () => {
  it("labels daily candles with month names at month starts and day numbers between", () => {
    const candles = series(91, 86400); // 1 Sep – 30 Nov
    const ticks = timeTicks(candles, { from: 0, to: 91, barSpacing: 8 }, plot);
    const texts = ticks.map((tick) => tick.text);
    expect(texts).toContain("Oct");
    expect(texts).toContain("Nov");
    expect(texts.some((text) => /^\d+$/.test(text))).toBe(true);
  });

  it("keeps labels at least 80 px apart and returns them left to right", () => {
    const candles = series(91, 86400);
    const xs = timeTicks(candles, { from: 0, to: 91, barSpacing: 8 }, plot).map((tick) => tick.x);
    xs.slice(1).forEach((x, i) => expect(x - xs[i]).toBeGreaterThanOrEqual(80));
  });

  it("labels hourly candles with day numbers at midnight and hours between", () => {
    const candles = series(72, 3600); // 1 Sep 00:00 – 3 Sep 23:00
    const texts = timeTicks(candles, { from: 0, to: 72, barSpacing: 8 }, plot).map((tick) => tick.text);
    expect(texts).toContain("2");
    expect(texts).toContain("3");
    expect(texts.some((text) => /^\d\d:00$/.test(text))).toBe(true);
  });

  it("places each label at its candle's x", () => {
    const candles = series(3, 86400);
    expect(timeTicks(candles, { from: 0, to: 3, barSpacing: 100 }, { ...plot, width: 300 })).toEqual([
      { x: 150, text: "2" },
      { x: 250, text: "3" },
    ]);
  });
});
