import type { Candle } from "../candles/Candle";
import { chartColors } from "./chartColors";
import { chartLayout } from "./chartLayout";
import type { PlotArea } from "./PlotArea";
import type { PriceRange } from "./PriceRange";
import { priceToY } from "./priceToY";
import type { Shape } from "./Shape";

export function lastPriceShapes(last: Candle, range: PriceRange, plot: PlotArea): Shape[] {
  const y = priceToY(last.close, range, plot);
  if (y < plot.top || y > plot.top + plot.height) {
    return [];
  }
  const right = plot.left + plot.width;
  const color = last.close >= last.open ? chartColors.up : chartColors.down;
  return [
    { kind: "line", x1: plot.left, y1: y, x2: right, y2: y, color, width: 1, dashed: true },
    { kind: "rect", x: right, y: y - 9, width: chartLayout.priceAxisWidth, height: 18, fill: color },
    { kind: "text", x: right + 6, y, text: last.close.toFixed(2), color: chartColors.labelText, align: "left" },
  ];
}
