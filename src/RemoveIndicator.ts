import type { ChartState } from "./ChartState";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { IRemoveIndicator } from "./IRemoveIndicator";
import type { IRenderIndicatorList } from "./ui/IRenderIndicatorList";

export class RemoveIndicator implements IRemoveIndicator {
  constructor(
    private readonly state: ChartState,
    private readonly drawIndicators: IDrawIndicators,
    private readonly renderIndicatorList: IRenderIndicatorList,
  ) {}

  execute(id: number): void {
    this.state.indicators = this.state.indicators.filter((indicator) => indicator.id !== id);
    this.drawIndicators.execute(this.state.candles, this.state.indicators);
    this.renderIndicatorList.execute(this.state.indicators);
  }
}
