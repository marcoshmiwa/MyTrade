import { describe, expect, it } from "vitest";
import { calculateEma } from "./calculateEma";

// Reference closes and EMA(50) computed independently in plain Python (see phases/06-add-ema.md).
const closes = [
  2396.0, 2404.67, 2413.19, 2412.59, 2420.35, 2427.53, 2425.24, 2431.01, 2435.99, 2431.38, 2434.79, 2428.67, 2430.71,
  2432.21, 2424.5, 2425.32, 2426.03, 2417.99, 2418.95, 2420.26, 2413.26, 2415.67, 2409.97, 2413.83, 2418.48, 2415.12,
  2421.33, 2428.24, 2426.97, 2435.01, 2443.41, 2443.24, 2451.93, 2451.73, 2460.08, 2468.04, 2466.67, 2473.47, 2479.56,
  2476.07, 2480.59, 2484.31, 2478.49, 2480.79, 2473.7, 2474.94, 2475.86, 2467.8, 2468.51, 2469.37, 2461.72, 2463.3,
  2465.44, 2459.44, 2462.98, 2458.5, 2463.62, 2469.51, 2467.34, 2474.63,
];
const expectedEma50 = [
  2440.4764, 2441.3094823529, 2442.171855594, 2443.0843318452, 2443.7257305964, 2444.4807999848, 2445.0305725344,
  2445.7595696899, 2446.6909591138, 2447.5007254231, 2448.5646185437,
];

describe("calculateEma", () => {
  it("returns null for the first period - 1 closes", () => {
    expect(calculateEma(closes, 50).slice(0, 49)).toEqual(Array(49).fill(null));
  });

  it("matches the reference EMA(50) (seeded with the SMA) to 1e-6", () => {
    const result = calculateEma(closes, 50).slice(49) as number[];
    expect(result).toHaveLength(expectedEma50.length);
    result.forEach((value, i) => expect(value).toBeCloseTo(expectedEma50[i], 6));
  });

  it("returns only nulls when there are fewer closes than the period", () => {
    expect(calculateEma([1, 2, 3], 5)).toEqual([null, null, null]);
  });
});
