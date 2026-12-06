import type { Candle } from "../candles/Candle";
import { candleShapes } from "./candleShapes";
import type { ChartLine } from "./ChartLine";
import type { ChartPanel } from "./ChartPanel";
import { lastPriceShapes } from "./lastPriceShapes";
import { lineLabelShapes } from "./lineLabelShapes";
import { lineShapes } from "./lineShapes";
import { panelShapes } from "./panelShapes";
import { paneLayout } from "./paneLayout";
import { priceAxisShapes } from "./priceAxisShapes";
import type { Shape } from "./Shape";
import { timeAxisShapes } from "./timeAxisShapes";
import { timeTicks } from "./timeTicks";
import type { Viewport } from "./Viewport";
import { visiblePriceRange } from "./visiblePriceRange";

export function chartShapes(
  candles: Candle[],
  lines: ChartLine[],
  panel: ChartPanel | null,
  viewport: Viewport,
  size: { width: number; height: number },
): Shape[] {
  if (viewport.to <= viewport.from) {
    return [];
  }
  const layout = paneLayout(size, panel !== null);
  const price = layout.price;
  const both = { ...price, height: price.height + (layout.panel?.height ?? 0) };
  const range = visiblePriceRange(candles, lines, viewport.from, viewport.to);
  return [
    ...priceAxisShapes(range, price),
    ...timeAxisShapes(timeTicks(candles, viewport, both), both),
    ...(panel && layout.panel ? panelShapes(panel, viewport, layout.panel) : []),
    ...candleShapes(candles, viewport, range, price),
    ...lines.flatMap((line) => lineShapes(line, viewport, range, price)),
    ...lines.flatMap((line) => lineLabelShapes(line, range, price)),
    ...lastPriceShapes(candles[candles.length - 1], range, price),
  ];
}
