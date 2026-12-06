import type { ChartLine } from "./ChartLine";
import type { PriceRange } from "./PriceRange";

/** The panel under the price chart (RSI): its lines, fixed scale and dashed guide levels. */
export type ChartPanel = {
  lines: ChartLine[];
  range: PriceRange;
  guides: number[];
};
