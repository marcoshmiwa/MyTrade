import type { Candle } from "../candles/Candle";
import { chartLayout } from "./chartLayout";
import { indexToX } from "./indexToX";
import type { PlotArea } from "./PlotArea";
import { timeBoundary } from "./timeBoundary";
import type { TimeTick } from "./TimeTick";
import type { Viewport } from "./Viewport";

export function timeTicks(candles: Candle[], viewport: Viewport, plot: PlotArea): TimeTick[] {
  const candidates = [];
  for (let index = Math.max(viewport.from, 1); index < viewport.to; index++) {
    const boundary = timeBoundary(candles[index - 1].time, candles[index].time);
    candidates.push({ ...boundary, x: indexToX(index, viewport, plot) });
  }
  candidates.sort((a, b) => b.weight - a.weight || b.x - a.x);
  const kept: TimeTick[] = [];
  candidates.forEach(({ x, text }) => {
    if (kept.every((tick) => Math.abs(tick.x - x) >= chartLayout.timeLabelGap)) {
      kept.push({ x, text });
    }
  });
  return kept.sort((a, b) => a.x - b.x);
}
