import type { Candle } from "../candles/Candle";
import { candleShapes } from "./candleShapes";
import type { ChartLine } from "./ChartLine";
import { chartLayout } from "./chartLayout";
import { lastPriceShapes } from "./lastPriceShapes";
import { lineLabelShapes } from "./lineLabelShapes";
import { lineShapes } from "./lineShapes";
import type { PlotArea } from "./PlotArea";
import { priceAxisShapes } from "./priceAxisShapes";
import type { Shape } from "./Shape";
import { timeAxisShapes } from "./timeAxisShapes";
import { timeTicks } from "./timeTicks";
import type { Viewport } from "./Viewport";
import { visiblePriceRange } from "./visiblePriceRange";

export function chartShapes(
  candles: Candle[],
  lines: ChartLine[],
  viewport: Viewport,
  size: { width: number; height: number },
): Shape[] {
  if (viewport.to <= viewport.from) {
    return [];
  }
  const plot: PlotArea = {
    left: 0,
    top: 0,
    width: size.width - chartLayout.priceAxisWidth,
    height: size.height - chartLayout.timeAxisHeight,
  };
  const range = visiblePriceRange(candles, lines, viewport.from, viewport.to);
  return [
    ...priceAxisShapes(range, plot),
    ...timeAxisShapes(timeTicks(candles, viewport, plot), plot),
    ...candleShapes(candles, viewport, range, plot),
    ...lines.flatMap((line) => lineShapes(line, viewport, range, plot)),
    ...lines.flatMap((line) => lineLabelShapes(line, range, plot)),
    ...lastPriceShapes(candles[candles.length - 1], range, plot),
  ];
}
