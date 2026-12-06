import { describe, expect, it } from "vitest";
import { timeBoundary } from "./timeBoundary";

const utc = (iso: string) => Date.parse(`${iso}Z`) / 1000;

describe("timeBoundary", () => {
  it("names the year when the year changes", () => {
    expect(timeBoundary(utc("2025-12-31T00:00:00"), utc("2026-01-01T00:00:00"))).toEqual({ weight: 5, text: "2026" });
  });

  it("names the month when the month changes", () => {
    expect(timeBoundary(utc("2026-10-31T00:00:00"), utc("2026-11-01T00:00:00"))).toEqual({ weight: 4, text: "Nov" });
  });

  it("gives the day number when the day changes", () => {
    expect(timeBoundary(utc("2026-11-26T23:00:00"), utc("2026-11-27T00:00:00"))).toEqual({ weight: 3, text: "27" });
  });

  it("prefers hours divisible by 6", () => {
    expect(timeBoundary(utc("2026-11-27T05:00:00"), utc("2026-11-27T06:00:00"))).toEqual({ weight: 2, text: "06:00" });
  });

  it("gives other hours the lowest weight", () => {
    expect(timeBoundary(utc("2026-11-27T12:00:00"), utc("2026-11-27T13:00:00"))).toEqual({ weight: 1, text: "13:00" });
  });

  it("names the month for a week candle that crosses into a new month", () => {
    expect(timeBoundary(utc("2026-10-26T00:00:00"), utc("2026-11-02T00:00:00"))).toEqual({ weight: 4, text: "Nov" });
  });
});
