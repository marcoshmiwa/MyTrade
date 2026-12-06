import { chartColors } from "./chartColors";
import { niceTicks } from "./niceTicks";
import type { PlotArea } from "./PlotArea";
import type { PriceRange } from "./PriceRange";
import { priceToY } from "./priceToY";
import type { Shape } from "./Shape";

export function priceAxisShapes(range: PriceRange, plot: PlotArea): Shape[] {
  const right = plot.left + plot.width;
  const border: Shape = { kind: "line", x1: right, y1: plot.top, x2: right, y2: plot.top + plot.height, color: chartColors.axisLine, width: 1, dashed: false };
  const ticks = niceTicks(range.min, range.max, Math.floor(plot.height / 40)).flatMap((price): Shape[] => {
    const y = priceToY(price, range, plot);
    return [
      { kind: "line", x1: plot.left, y1: y, x2: right, y2: y, color: chartColors.grid, width: 1, dashed: false },
      { kind: "text", x: right + 6, y, text: price.toFixed(2), color: chartColors.axisText, align: "left" },
    ];
  });
  return [border, ...ticks];
}
