import type { Indicator } from "../indicators/Indicator";
import { indicatorListHtml } from "./indicatorListHtml";
import type { IRenderIndicatorList } from "./IRenderIndicatorList";

export class RenderIndicatorList implements IRenderIndicatorList {
  constructor(private readonly list: Pick<HTMLElement, "innerHTML">) {}

  execute(indicators: Indicator[]): void {
    this.list.innerHTML = indicatorListHtml(indicators);
  }
}
