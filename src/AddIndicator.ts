import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { IAddIndicator } from "./IAddIndicator";
import type { IndicatorKind } from "./indicators/IndicatorKind";
import type { IRenderIndicatorList } from "./ui/IRenderIndicatorList";

export class AddIndicator implements IAddIndicator {
  constructor(
    private readonly state: ChartState,
    private readonly drawIndicators: IDrawIndicators,
    private readonly renderIndicatorList: IRenderIndicatorList,
  ) {}

  execute(kind: IndicatorKind, period: number): void {
    this.state.indicators.push({ id: this.state.nextId++, kind, period });
    this.drawIndicators.execute(this.state.candles, this.state.indicators);
    this.renderIndicatorList.execute(this.state.indicators);
  }
}
