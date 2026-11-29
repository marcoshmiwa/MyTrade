import type { Indicator } from "../indicators/Indicator";

export interface IRenderIndicatorList {
  execute(indicators: Indicator[]): void;
}
