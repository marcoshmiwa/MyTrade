import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { IAddIndicator } from "./IAddIndicator";
import type { IndicatorKind } from "./indicators/IndicatorKind";

export class AddIndicator implements IAddIndicator {
  constructor(
    private readonly state: ChartState,
    private readonly drawIndicators: IDrawIndicators,
  ) {}

  execute(kind: IndicatorKind, period: number): void {
    this.state.indicators.push({ id: this.state.nextId++, kind, period });
    this.drawIndicators.execute(this.state.candles, this.state.indicators);
  }
}
