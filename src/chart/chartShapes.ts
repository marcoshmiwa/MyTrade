import type { Candle } from "../candles/Candle";
import { candleShapes } from "./candleShapes";
import { chartLayout } from "./chartLayout";
import { lastPriceShapes } from "./lastPriceShapes";
import type { PlotArea } from "./PlotArea";
import { priceAxisShapes } from "./priceAxisShapes";
import type { Shape } from "./Shape";
import type { Viewport } from "./Viewport";
import { visiblePriceRange } from "./visiblePriceRange";

export function chartShapes(candles: Candle[], viewport: Viewport, size: { width: number; height: number }): Shape[] {
  if (viewport.to <= viewport.from) {
    return [];
  }
  const plot: PlotArea = { left: 0, top: 0, width: size.width - chartLayout.priceAxisWidth, height: size.height };
  const range = visiblePriceRange(candles, viewport.from, viewport.to);
  return [
    ...candleShapes(candles, viewport, range, plot),
    ...priceAxisShapes(range, plot),
    ...lastPriceShapes(candles[candles.length - 1], range, plot),
  ];
}
