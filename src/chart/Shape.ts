/** One plain drawing instruction; the chart is a list of these, painted by `PaintShapes`. */
export type Shape =
  | { kind: "rect"; x: number; y: number; width: number; height: number; fill: string }
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number; color: string; width: number; dashed: boolean }
  | { kind: "path"; points: [number, number][]; color: string; width: number }
  | { kind: "text"; x: number; y: number; text: string; color: string; align: "left" | "center" | "right" };
