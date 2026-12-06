import type { Candle } from "../candles/Candle";
import type { ChartLine } from "./ChartLine";
import type { ChartPanel } from "./ChartPanel";
import type { Viewport } from "./Viewport";

/** What the own chart currently shows; one object shared by the chart classes. */
export type ChartView = {
  candles: Candle[];
  lines: ChartLine[];
  panel: ChartPanel | null;
  viewport: Viewport;
};
