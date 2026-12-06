import type { PlotArea } from "./PlotArea";
import type { Viewport } from "./Viewport";

export function indexToX(index: number, viewport: Viewport, plot: PlotArea): number {
  return plot.left + plot.width - (viewport.to - index - 0.5) * viewport.barSpacing;
}
