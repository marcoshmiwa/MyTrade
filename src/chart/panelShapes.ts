import type { ChartPanel } from "./ChartPanel";
import { chartColors } from "./chartColors";
import { chartLayout } from "./chartLayout";
import { lineLabelShapes } from "./lineLabelShapes";
import { lineShapes } from "./lineShapes";
import type { PlotArea } from "./PlotArea";
import { priceAxisShapes } from "./priceAxisShapes";
import { priceToY } from "./priceToY";
import type { Shape } from "./Shape";
import type { Viewport } from "./Viewport";

export function panelShapes(panel: ChartPanel, viewport: Viewport, plot: PlotArea): Shape[] {
  const margin = (panel.range.max - panel.range.min) * 0.05;
  const range = { min: panel.range.min - margin, max: panel.range.max + margin };
  const right = plot.left + plot.width;
  return [
    { kind: "line", x1: plot.left, y1: plot.top, x2: right + chartLayout.priceAxisWidth, y2: plot.top, color: chartColors.axisLine, width: 1, dashed: false },
    ...priceAxisShapes(range, plot),
    ...panel.guides.map((guide): Shape => {
      const y = priceToY(guide, range, plot);
      return { kind: "line", x1: plot.left, y1: y, x2: right, y2: y, color: chartColors.guide, width: 1, dashed: true };
    }),
    ...panel.lines.flatMap((line) => lineShapes(line, viewport, range, plot)),
    ...panel.lines.flatMap((line) => lineLabelShapes(line, range, plot)),
  ];
}
