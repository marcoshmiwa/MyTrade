import type { Candle } from "../candles/Candle";
import type { PriceRange } from "./PriceRange";

export function visiblePriceRange(candles: Candle[], from: number, to: number): PriceRange {
  const visible = candles.slice(from, to);
  const low = Math.min(...visible.map((candle) => candle.low));
  const high = Math.max(...visible.map((candle) => candle.high));
  const padding = high > low ? (high - low) * 0.1 : 1;
  return { min: low - padding, max: high + padding };
}
