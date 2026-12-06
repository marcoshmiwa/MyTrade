import { describe, expect, it } from "vitest";
import { priceAxisShapes } from "./priceAxisShapes";
import type { Shape } from "./Shape";

const plot = { left: 0, top: 0, width: 800, height: 400 };
const range = { min: 2637, max: 2872 };
const texts = (shapes: Shape[]) => shapes.filter((shape) => shape.kind === "text");

describe("priceAxisShapes", () => {
  it("draws a border at the plot's right edge", () => {
    expect(priceAxisShapes(range, plot)[0]).toMatchObject({ kind: "line", x1: 800, y1: 0, x2: 800, y2: 400 });
  });

  it("labels round prices with 2 decimals, right of the plot", () => {
    const labels = texts(priceAxisShapes(range, plot));
    expect(labels.map((label) => label.text)).toEqual([
      "2650.00", "2675.00", "2700.00", "2725.00", "2750.00", "2775.00", "2800.00", "2825.00", "2850.00",
    ]);
    expect(labels[0]).toMatchObject({ x: 806, align: "left" });
  });

  it("places each label at its price's height", () => {
    const [first] = texts(priceAxisShapes({ min: 0, max: 100 }, { ...plot, height: 200 }));
    expect(first).toMatchObject({ text: "0.00", y: 200 });
  });

  it("covers the range to within one step at both ends", () => {
    const values = texts(priceAxisShapes(range, plot)).map((label) => Number(label.text));
    expect(values[0] - range.min).toBeLessThan(25);
    expect(range.max - values[values.length - 1]).toBeLessThan(25);
  });

  it("draws a grid line across the plot at each label", () => {
    const shapes = priceAxisShapes({ min: 0, max: 100 }, { ...plot, height: 200 });
    expect(shapes[1]).toEqual({ kind: "line", x1: 0, y1: 200, x2: 800, y2: 200, color: "#eeeeee", width: 1, dashed: false });
    expect(shapes.filter((shape) => shape.kind === "line")).toHaveLength(1 + texts(shapes).length);
  });
});
