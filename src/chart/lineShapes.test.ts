import { describe, expect, it } from "vitest";
import { lineShapes } from "./lineShapes";

const plot = { left: 0, top: 0, width: 40, height: 100 };
const range = { min: 0, max: 100 };
const viewport = { from: 0, to: 4, barSpacing: 10 };

describe("lineShapes", () => {
  it("draws one path through the visible values at their candles", () => {
    const line = { label: "SMA 2", color: "#2962FF", values: [null, 20, 50, 80] };
    expect(lineShapes(line, viewport, range, plot)).toEqual([
      { kind: "path", points: [[15, 80], [25, 50], [35, 20]], color: "#2962FF", width: 2 },
    ]);
  });

  it("uses only the visible candles", () => {
    const line = { label: "SMA 2", color: "#2962FF", values: [10, 20, 50, 80, 90] };
    const [path] = lineShapes(line, { from: 1, to: 3, barSpacing: 10 }, range, { ...plot, width: 20 });
    expect(path.kind === "path" && path.points).toEqual([[5, 80], [15, 50]]);
  });

  it("draws nothing with fewer than two visible values", () => {
    expect(lineShapes({ label: "EMA 4", color: "#FF6D00", values: [null, null, null, 40] }, viewport, range, plot)).toEqual([]);
  });
});
