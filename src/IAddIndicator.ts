import type { IndicatorKind } from "./indicators/IndicatorKind";

export interface IAddIndicator {
  execute(kind: IndicatorKind, period: number): void;
}
