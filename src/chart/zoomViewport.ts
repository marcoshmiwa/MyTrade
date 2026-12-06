import { chartLayout } from "./chartLayout";
import type { PlotArea } from "./PlotArea";
import type { Viewport } from "./Viewport";

export function zoomViewport(viewport: Viewport, candleCount: number, plot: PlotArea, anchorX: number, factor: number): Viewport {
  const right = plot.left + plot.width;
  const barSpacing = Math.min(chartLayout.maxBarSpacing, Math.max(plot.width / candleCount, viewport.barSpacing * factor));
  const anchorIndex = Math.floor(viewport.to - (right - anchorX) / viewport.barSpacing);
  const visible = Math.floor(plot.width / barSpacing);
  const wanted = Math.round(anchorIndex + 0.5 + (right - anchorX) / barSpacing);
  const to = Math.min(candleCount, Math.max(Math.min(candleCount, visible), wanted));
  return { from: Math.max(0, to - visible), to, barSpacing };
}
