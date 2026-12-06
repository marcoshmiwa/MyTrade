import { describe, expect, it } from "vitest";
import { timeAxisShapes } from "./timeAxisShapes";

const plot = { left: 0, top: 0, width: 800, height: 372 };

describe("timeAxisShapes", () => {
  it("draws a border along the bottom of the plot", () => {
    expect(timeAxisShapes([], plot)).toEqual([
      { kind: "line", x1: 0, y1: 372, x2: 800, y2: 372, color: "#d0d0d0", width: 1, dashed: false },
    ]);
  });

  it("draws a grid line through the plot at each tick", () => {
    const [, grid] = timeAxisShapes([{ x: 100, text: "Nov" }], plot);
    expect(grid).toEqual({ kind: "line", x1: 100, y1: 0, x2: 100, y2: 372, color: "#eeeeee", width: 1, dashed: false });
  });

  it("centres each label under its grid line in the axis strip", () => {
    const [, , label] = timeAxisShapes([{ x: 100, text: "Nov" }], plot);
    expect(label).toEqual({ kind: "text", x: 100, y: 386, text: "Nov", color: "#333333", align: "center" });
  });
});
