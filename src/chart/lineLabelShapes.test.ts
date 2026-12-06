import { describe, expect, it } from "vitest";
import { lineLabelShapes } from "./lineLabelShapes";

const plot = { left: 0, top: 0, width: 800, height: 100 };
const range = { min: 0, max: 100 };

describe("lineLabelShapes", () => {
  it("puts the latest value in a box on the axis and the name beside it", () => {
    const line = { label: "SMA 20", color: "#2962FF", values: [null, 30, 40] };
    expect(lineLabelShapes(line, range, plot)).toEqual([
      { kind: "rect", x: 800, y: 51, width: 70, height: 18, fill: "#2962FF" },
      { kind: "text", x: 806, y: 60, text: "40.00", color: "#ffffff", align: "left" },
      { kind: "text", x: 796, y: 60, text: "SMA 20", color: "#2962FF", align: "right" },
    ]);
  });

  it("draws nothing when the latest value is outside the plot", () => {
    expect(lineLabelShapes({ label: "EMA 50", color: "#FF6D00", values: [150] }, range, plot)).toEqual([]);
  });

  it("draws nothing for a line without values", () => {
    expect(lineLabelShapes({ label: "EMA 50", color: "#FF6D00", values: [null, null] }, range, plot)).toEqual([]);
  });
});
