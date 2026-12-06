import { chartLayout } from "./chartLayout";
import type { Viewport } from "./Viewport";

export function initialViewport(candleCount: number, plotWidth: number): Viewport {
  const { barSpacing } = chartLayout;
  const visible = Math.min(candleCount, Math.max(0, Math.floor(plotWidth / barSpacing)));
  return { from: candleCount - visible, to: candleCount, barSpacing };
}
