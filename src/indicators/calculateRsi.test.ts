import { describe, expect, it } from "vitest";
import { calculateRsi } from "./calculateRsi";

// Reference closes and Wilder RSI(14) computed independently in plain Python (see phases/10-add-rsi.md).
// The closes are StockCharts' RSI example; its published first value (70.53) agrees to rounding.
const closes = [
  44.34, 44.09, 44.15, 43.61, 44.33, 44.83, 45.1, 45.42, 45.84, 46.08, 45.89, 46.03, 45.61, 46.28, 46.28, 46.0, 46.03,
  46.41, 46.22, 45.64, 46.21, 46.25, 45.71, 46.45, 45.78, 45.35, 44.03, 44.18, 44.22, 44.57, 43.42, 42.66, 43.13,
];
const expectedRsi14 = [
  70.4641350211, 66.2496185536, 66.4809418347, 69.3468531629, 66.2947126589, 57.9150206701, 62.88071831,
  63.2087887183, 56.0115847895, 62.3399293109, 54.6709713777, 50.3868151951, 40.0194237913, 41.4926354042,
  41.9024296785, 45.4994972387, 37.3227783134, 33.0904825727, 37.7887719821,
];

describe("calculateRsi", () => {
  it("returns null for the first period closes", () => {
    expect(calculateRsi(closes, 14).slice(0, 14)).toEqual(Array(14).fill(null));
  });

  it("matches the reference Wilder RSI(14) to 1e-6", () => {
    const result = calculateRsi(closes, 14).slice(14) as number[];
    expect(result).toHaveLength(expectedRsi14.length);
    result.forEach((value, i) => expect(value).toBeCloseTo(expectedRsi14[i], 6));
  });

  it("keeps every value within 0 to 100", () => {
    const values = calculateRsi(closes, 14).filter((v): v is number => v !== null);
    values.forEach((value) => {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    });
  });

  it("returns 100 when prices only rise", () => {
    const rising = Array.from({ length: 20 }, (_, i) => 100 + i);
    expect(calculateRsi(rising, 14).slice(14)).toEqual(Array(6).fill(100));
  });

  it("returns only nulls when there are not more closes than the period", () => {
    expect(calculateRsi([1, 2, 3], 3)).toEqual([null, null, null]);
  });
});
