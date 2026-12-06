import { describe, expect, it } from "vitest";
import { type PaintContext, PaintShapes } from "./PaintShapes";

function fakeContext() {
  const calls: unknown[][] = [];
  const context = {
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 0,
    font: "",
    textAlign: "start",
    textBaseline: "alphabetic",
    clearRect: (...args: unknown[]) => calls.push(["clearRect", ...args]),
    fillRect: (...args: unknown[]) => calls.push(["fillRect", context.fillStyle, ...args]),
    beginPath: () => calls.push(["beginPath"]),
    moveTo: (...args: unknown[]) => calls.push(["moveTo", ...args]),
    lineTo: (...args: unknown[]) => calls.push(["lineTo", ...args]),
    stroke: () => calls.push(["stroke", context.strokeStyle, context.lineWidth]),
    setLineDash: (segments: number[]) => calls.push(["setLineDash", segments]),
    fillText: (...args: unknown[]) => calls.push(["fillText", context.fillStyle, context.textAlign, ...args]),
  };
  return { calls, context: context as unknown as PaintContext };
}

describe("PaintShapes", () => {
  it("clears the whole canvas first", () => {
    const { calls, context } = fakeContext();
    new PaintShapes(context).execute([{ kind: "rect", x: 1, y: 2, width: 3, height: 4, fill: "#f00" }], 800, 600);
    expect(calls[0]).toEqual(["clearRect", 0, 0, 800, 600]);
  });

  it("fills a rect with its colour", () => {
    const { calls, context } = fakeContext();
    new PaintShapes(context).execute([{ kind: "rect", x: 1, y: 2, width: 3, height: 4, fill: "#f00" }], 800, 600);
    expect(calls).toContainEqual(["fillRect", "#f00", 1, 2, 3, 4]);
  });

  it("strokes a dashed line and resets the dash afterwards", () => {
    const { calls, context } = fakeContext();
    new PaintShapes(context).execute(
      [{ kind: "line", x1: 0, y1: 5, x2: 10, y2: 5, color: "#0f0", width: 1, dashed: true }],
      800,
      600,
    );
    expect(calls.slice(1)).toEqual([
      ["setLineDash", [4, 4]],
      ["beginPath"],
      ["moveTo", 0, 5],
      ["lineTo", 10, 5],
      ["stroke", "#0f0", 1],
      ["setLineDash", []],
    ]);
  });

  it("strokes a solid line without a dash", () => {
    const { calls, context } = fakeContext();
    new PaintShapes(context).execute(
      [{ kind: "line", x1: 0, y1: 5, x2: 10, y2: 5, color: "#0f0", width: 1, dashed: false }],
      800,
      600,
    );
    expect(calls[1]).toEqual(["setLineDash", []]);
  });

  it("writes text with its colour and alignment, vertically centred", () => {
    const { calls, context } = fakeContext();
    new PaintShapes(context).execute(
      [{ kind: "text", x: 806, y: 75, text: "25.00", color: "#333", align: "left" }],
      800,
      600,
    );
    expect(calls).toContainEqual(["fillText", "#333", "left", "25.00", 806, 75]);
    expect((context as { textBaseline: string }).textBaseline).toBe("middle");
  });

  it("strokes a path as one solid line through its points", () => {
    const { calls, context } = fakeContext();
    new PaintShapes(context).execute(
      [{ kind: "path", points: [[0, 10], [5, 20], [10, 15]], color: "#2962FF", width: 2 }],
      800,
      600,
    );
    expect(calls.slice(1)).toEqual([
      ["setLineDash", []],
      ["beginPath"],
      ["moveTo", 0, 10],
      ["lineTo", 5, 20],
      ["lineTo", 10, 15],
      ["stroke", "#2962FF", 2],
      ["setLineDash", []],
    ]);
  });
});
