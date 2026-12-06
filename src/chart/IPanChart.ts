import type { Viewport } from "./Viewport";

export interface IPanChart {
  execute(startViewport: Viewport, deltaX: number): void;
}
