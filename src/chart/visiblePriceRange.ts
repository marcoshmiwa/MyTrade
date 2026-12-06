import type { Candle } from "../candles/Candle";
import type { ChartLine } from "./ChartLine";
import type { PriceRange } from "./PriceRange";

export function visiblePriceRange(candles: Candle[], lines: ChartLine[], from: number, to: number): PriceRange {
  const visible = candles.slice(from, to);
  const lineValues = lines.flatMap((line) => line.values.slice(from, to).filter((value): value is number => value !== null));
  const low = Math.min(...visible.map((candle) => candle.low), ...lineValues);
  const high = Math.max(...visible.map((candle) => candle.high), ...lineValues);
  const padding = high > low ? (high - low) * 0.1 : 1;
  return { min: low - padding, max: high + padding };
}
