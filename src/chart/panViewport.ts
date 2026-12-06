import type { Viewport } from "./Viewport";

export function panViewport(viewport: Viewport, candleCount: number, plotWidth: number, shiftBars: number): Viewport {
  const visible = Math.floor(plotWidth / viewport.barSpacing);
  const to = Math.min(candleCount, Math.max(Math.min(candleCount, visible), viewport.to - shiftBars));
  return { from: Math.max(0, to - visible), to, barSpacing: viewport.barSpacing };
}
