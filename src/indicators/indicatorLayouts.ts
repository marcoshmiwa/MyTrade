import type { IndicatorKind } from "./IndicatorKind";

export type IndicatorLayout = {
  pane: number;
  range?: { min: number; max: number };
  guides: number[];
};

export const indicatorLayouts: Record<IndicatorKind, IndicatorLayout> = {
  sma: { pane: 0, guides: [] },
  ema: { pane: 0, guides: [] },
  rsi: { pane: 1, range: { min: 0, max: 100 }, guides: [30, 70] },
};
