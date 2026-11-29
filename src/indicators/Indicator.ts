import type { IndicatorKind } from "./IndicatorKind";

export type Indicator = {
  id: number;
  kind: IndicatorKind;
  period: number;
};
