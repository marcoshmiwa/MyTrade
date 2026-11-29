import type { ISeriesApi, UTCTimestamp } from "lightweight-charts";
import type { Candle } from "../candles/Candle";
import type { IDrawCandles } from "./IDrawCandles";

export class DrawCandles implements IDrawCandles {
  constructor(private readonly series: Pick<ISeriesApi<"Candlestick">, "setData">) {}

  execute(candles: Candle[]): void {
    this.series.setData(candles.map((candle) => ({ ...candle, time: candle.time as UTCTimestamp })));
  }
}
