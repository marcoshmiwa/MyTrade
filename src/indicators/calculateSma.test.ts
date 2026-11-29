import { describe, expect, it } from "vitest";
import { calculateSma } from "./calculateSma";

// Reference closes and SMA(20) computed independently in plain Python (see phases/05-add-sma.md).
const closes = [
  44.34, 44.09, 44.15, 43.61, 44.33, 44.83, 45.1, 45.42, 45.84, 46.08, 45.89, 46.03, 45.61, 46.28, 46.28, 46.0, 46.03,
  46.41, 46.22, 45.64, 46.21, 46.25, 45.71, 46.45, 45.78, 45.35, 44.03, 44.18, 44.22, 44.57, 43.42, 42.66, 43.13,
];
const expectedSma20 = [
  45.409, 45.5025, 45.6105, 45.6885, 45.8305, 45.903, 45.929, 45.8755, 45.8135, 45.7325, 45.657, 45.5335, 45.365,
  45.241,
];

describe("calculateSma", () => {
  it("returns null for the first period - 1 closes", () => {
    const result = calculateSma(closes, 20);
    expect(result.slice(0, 19)).toEqual(Array(19).fill(null));
  });

  it("matches the reference SMA(20) to 1e-6", () => {
    const result = calculateSma(closes, 20).slice(19) as number[];
    expect(result).toHaveLength(expectedSma20.length);
    result.forEach((value, i) => expect(value).toBeCloseTo(expectedSma20[i], 6));
  });

  it("averages the last period closes", () => {
    const oneToThirty = Array.from({ length: 30 }, (_, i) => i + 1);
    const result = calculateSma(oneToThirty, 20);
    expect(result[19]).toBe(10.5);
    expect(result[29]).toBe(20.5);
  });

  it("returns only nulls when there are fewer closes than the period", () => {
    expect(calculateSma([1, 2, 3], 5)).toEqual([null, null, null]);
  });
});
