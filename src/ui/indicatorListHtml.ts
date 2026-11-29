import type { Indicator } from "../indicators/Indicator";
import { indicatorLabel } from "../indicators/indicatorLabel";

export function indicatorListHtml(indicators: Indicator[]): string {
  return indicators
    .map((indicator) => {
      const label = indicatorLabel(indicator);
      return `<li>${label} <button type="button" data-remove="${indicator.id}" aria-label="Remove ${label}">✕</button></li>`;
    })
    .join("");
}
