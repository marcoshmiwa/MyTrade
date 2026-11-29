import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { IAddIndicator } from "./IAddIndicator";
import type { IndicatorKind } from "./indicators/IndicatorKind";
import { validatePeriod } from "./indicators/validatePeriod";
import type { IRenderIndicatorList } from "./ui/IRenderIndicatorList";
import type { IShowMessage } from "./ui/IShowMessage";

export class AddIndicator implements IAddIndicator {
  constructor(
    private readonly state: ChartState,
    private readonly drawIndicators: IDrawIndicators,
    private readonly renderIndicatorList: IRenderIndicatorList,
    private readonly showMessage: IShowMessage,
  ) {}

  execute(kind: IndicatorKind, period: number): void {
    const error = validatePeriod(period, this.state.candles.length);
    if (error !== null) {
      this.showMessage.execute(error);
      return;
    }
    this.state.indicators.push({ id: this.state.nextId++, kind, period });
    this.drawIndicators.execute(this.state.candles, this.state.indicators);
    this.renderIndicatorList.execute(this.state.indicators);
    this.showMessage.execute("");
  }
}
