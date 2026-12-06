import type { Candle } from "../candles/Candle";
import { chartColors } from "./chartColors";
import { indexToX } from "./indexToX";
import type { PlotArea } from "./PlotArea";
import type { PriceRange } from "./PriceRange";
import { priceToY } from "./priceToY";
import type { Shape } from "./Shape";
import type { Viewport } from "./Viewport";

export function candleShapes(candles: Candle[], viewport: Viewport, range: PriceRange, plot: PlotArea): Shape[] {
  const bodyWidth = Math.max(1, viewport.barSpacing * 0.7);
  return candles.slice(viewport.from, viewport.to).flatMap((candle, offset): Shape[] => {
    const x = indexToX(viewport.from + offset, viewport, plot);
    const color = candle.close >= candle.open ? chartColors.up : chartColors.down;
    const bodyTop = priceToY(Math.max(candle.open, candle.close), range, plot);
    const bodyBottom = priceToY(Math.min(candle.open, candle.close), range, plot);
    return [
      { kind: "line", x1: x, y1: priceToY(candle.high, range, plot), x2: x, y2: priceToY(candle.low, range, plot), color, width: 1, dashed: false },
      { kind: "rect", x: x - bodyWidth / 2, y: bodyTop, width: bodyWidth, height: Math.max(1, bodyBottom - bodyTop), fill: color },
    ];
  });
}
