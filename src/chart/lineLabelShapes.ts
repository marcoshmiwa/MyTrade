import type { ChartLine } from "./ChartLine";
import { chartColors } from "./chartColors";
import { chartLayout } from "./chartLayout";
import type { PlotArea } from "./PlotArea";
import type { PriceRange } from "./PriceRange";
import { priceToY } from "./priceToY";
import type { Shape } from "./Shape";

export function lineLabelShapes(line: ChartLine, range: PriceRange, plot: PlotArea): Shape[] {
  const latest = line.values.filter((value) => value !== null).at(-1);
  if (latest === undefined || latest === null) {
    return [];
  }
  const y = priceToY(latest, range, plot);
  if (y < plot.top || y > plot.top + plot.height) {
    return [];
  }
  const right = plot.left + plot.width;
  return [
    { kind: "rect", x: right, y: y - 9, width: chartLayout.priceAxisWidth, height: 18, fill: line.color },
    { kind: "text", x: right + 6, y, text: latest.toFixed(2), color: chartColors.labelText, align: "left" },
    { kind: "text", x: right - 4, y, text: line.label, color: line.color, align: "right" },
  ];
}
