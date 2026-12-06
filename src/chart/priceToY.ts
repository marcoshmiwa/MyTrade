import type { PlotArea } from "./PlotArea";
import type { PriceRange } from "./PriceRange";

export function priceToY(price: number, range: PriceRange, plot: PlotArea): number {
  return plot.top + ((range.max - price) / (range.max - range.min)) * plot.height;
}
