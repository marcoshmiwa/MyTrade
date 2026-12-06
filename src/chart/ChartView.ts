import type { Candle } from "../candles/Candle";
import type { Viewport } from "./Viewport";

/** What the own chart currently shows; one object shared by the chart classes. */
export type ChartView = {
  candles: Candle[];
  viewport: Viewport;
};
