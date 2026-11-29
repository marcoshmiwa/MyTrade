import type { LineData, UTCTimestamp } from "lightweight-charts";
import type { Candle } from "../candles/Candle";

export function toLineData(candles: Candle[], values: (number | null)[]): LineData<UTCTimestamp>[] {
  return candles.flatMap((candle, index) => {
    const value = values[index];
    return value === null ? [] : [{ time: candle.time as UTCTimestamp, value }];
  });
}
