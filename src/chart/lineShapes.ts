import type { ChartLine } from "./ChartLine";
import { indexToX } from "./indexToX";
import type { PlotArea } from "./PlotArea";
import type { PriceRange } from "./PriceRange";
import { priceToY } from "./priceToY";
import type { Shape } from "./Shape";
import type { Viewport } from "./Viewport";

export function lineShapes(line: ChartLine, viewport: Viewport, range: PriceRange, plot: PlotArea): Shape[] {
  const points: [number, number][] = [];
  for (let index = viewport.from; index < viewport.to; index++) {
    const value = line.values[index];
    if (value !== null && value !== undefined) {
      points.push([indexToX(index, viewport, plot), priceToY(value, range, plot)]);
    }
  }
  return points.length < 2 ? [] : [{ kind: "path", points, color: line.color, width: 2 }];
}
