import { describe, expect, it } from "vitest";
import { panelShapes } from "./panelShapes";
import type { Shape } from "./Shape";

const plot = { left: 0, top: 300, width: 800, height: 100 };
const line = { label: "RSI 14", color: "#8E24AA", values: [null, 20, 50, 80] };
const panel = { lines: [line], range: { min: 0, max: 100 }, guides: [30, 70] };
const viewport = { from: 0, to: 4, barSpacing: 200 };
const yOf = (value: number) => 300 + ((105 - value) / 110) * 100; // range widened by 5% each side

describe("panelShapes", () => {
  it("draws a border along the panel's top", () => {
    expect(panelShapes(panel, viewport, plot)[0]).toMatchObject({ kind: "line", y1: 300, y2: 300, x1: 0, x2: 870 });
  });

  it("labels the fixed scale including 0 and 100", () => {
    const texts = panelShapes(panel, viewport, plot).flatMap((shape) => (shape.kind === "text" ? [shape.text] : []));
    expect(texts).toContain("0.00");
    expect(texts).toContain("100.00");
  });

  it("draws dashed grey guide lines at 30 and 70", () => {
    const guides = panelShapes(panel, viewport, plot).filter(
      (shape): shape is Extract<Shape, { kind: "line" }> => shape.kind === "line" && shape.dashed,
    );
    expect(guides.map((guide) => guide.color)).toEqual(["#9e9e9e", "#9e9e9e"]);
    expect(guides[0].y1).toBeCloseTo(yOf(30));
    expect(guides[1].y1).toBeCloseTo(yOf(70));
  });

  it("draws its lines inside the panel's area", () => {
    const path = panelShapes(panel, viewport, plot).find((shape) => shape.kind === "path");
    expect(path?.kind === "path" && path.points.every(([, y]) => y >= 300 && y <= 400)).toBe(true);
    expect(path?.kind === "path" && path.points[0][1]).toBeCloseTo(yOf(20));
  });
});
