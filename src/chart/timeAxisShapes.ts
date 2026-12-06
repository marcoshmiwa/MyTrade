import { chartColors } from "./chartColors";
import { chartLayout } from "./chartLayout";
import type { PlotArea } from "./PlotArea";
import type { Shape } from "./Shape";
import type { TimeTick } from "./TimeTick";

export function timeAxisShapes(ticks: TimeTick[], plot: PlotArea): Shape[] {
  const bottom = plot.top + plot.height;
  const border: Shape = { kind: "line", x1: plot.left, y1: bottom, x2: plot.left + plot.width, y2: bottom, color: chartColors.axisLine, width: 1, dashed: false };
  return [
    border,
    ...ticks.flatMap((tick): Shape[] => [
      { kind: "line", x1: tick.x, y1: plot.top, x2: tick.x, y2: bottom, color: chartColors.grid, width: 1, dashed: false },
      { kind: "text", x: tick.x, y: bottom + chartLayout.timeAxisHeight / 2, text: tick.text, color: chartColors.axisText, align: "center" },
    ]),
  ];
}
