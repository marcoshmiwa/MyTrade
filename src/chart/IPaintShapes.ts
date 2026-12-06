import type { Shape } from "./Shape";

export interface IPaintShapes {
  execute(shapes: Shape[], width: number, height: number): void;
}
