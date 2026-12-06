import type { Candle } from "../candles/Candle";
import { chartLayout } from "./chartLayout";
import { chartShapes } from "./chartShapes";
import type { IDrawCandles } from "./IDrawCandles";
import type { IPaintShapes } from "./IPaintShapes";
import { initialViewport } from "./initialViewport";

export class DrawChartCandles implements IDrawCandles {
  constructor(
    private readonly canvas: { width: number; height: number },
    private readonly paintShapes: IPaintShapes,
  ) {}

  execute(candles: Candle[]): void {
    const { width, height } = this.canvas;
    const viewport = initialViewport(candles.length, width - chartLayout.priceAxisWidth);
    this.paintShapes.execute(chartShapes(candles, viewport, { width, height }), width, height);
  }
}
