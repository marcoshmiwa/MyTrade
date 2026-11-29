import type { IndicatorKind } from "./IndicatorKind";

export const defaultPeriods: Record<IndicatorKind, number> = {
  sma: 20,
  ema: 50,
  rsi: 14,
};
