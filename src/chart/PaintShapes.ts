import type { IPaintShapes } from "./IPaintShapes";
import type { Shape } from "./Shape";

export type PaintContext = Pick<
  CanvasRenderingContext2D,
  | "clearRect"
  | "fillRect"
  | "beginPath"
  | "moveTo"
  | "lineTo"
  | "stroke"
  | "setLineDash"
  | "fillText"
  | "fillStyle"
  | "strokeStyle"
  | "lineWidth"
  | "font"
  | "textAlign"
  | "textBaseline"
>;

export class PaintShapes implements IPaintShapes {
  constructor(private readonly context: PaintContext) {}

  execute(shapes: Shape[], width: number, height: number): void {
    const context = this.context;
    context.clearRect(0, 0, width, height);
    context.font = "12px system-ui, sans-serif";
    context.textBaseline = "middle";
    shapes.forEach((shape) => {
      if (shape.kind === "rect") {
        context.fillStyle = shape.fill;
        context.fillRect(shape.x, shape.y, shape.width, shape.height);
      } else if (shape.kind === "line") {
        context.strokeStyle = shape.color;
        context.lineWidth = shape.width;
        context.setLineDash(shape.dashed ? [4, 4] : []);
        context.beginPath();
        context.moveTo(shape.x1, shape.y1);
        context.lineTo(shape.x2, shape.y2);
        context.stroke();
      } else if (shape.kind === "path") {
        context.strokeStyle = shape.color;
        context.lineWidth = shape.width;
        context.setLineDash([]);
        context.beginPath();
        shape.points.forEach(([x, y], index) => (index === 0 ? context.moveTo(x, y) : context.lineTo(x, y)));
        context.stroke();
      } else {
        context.fillStyle = shape.color;
        context.textAlign = shape.align;
        context.fillText(shape.text, shape.x, shape.y);
      }
    });
    context.setLineDash([]);
  }
}
