import type { Indicator } from "./Indicator";

export function indicatorLabel(indicator: Indicator): string {
  return `${indicator.kind.toUpperCase()} ${indicator.period}`;
}
