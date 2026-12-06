import type { ChartState } from "./ChartState";
import type { IFetchCandles } from "./candles/IFetchCandles";
import type { Timeframe } from "./candles/Timeframe";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { IShowChart } from "./IShowChart";
import { describeLoadError } from "./ui/describeLoadError";
import type { IShowMessage } from "./ui/IShowMessage";

export class ShowChart implements IShowChart {
  constructor(
    private readonly fetchCandles: IFetchCandles,
    private readonly drawCandles: IDrawCandles,
    private readonly showMessage: IShowMessage,
    private readonly state: ChartState,
    private readonly drawIndicators: IDrawIndicators,
  ) {}

  async execute(timeframe: Timeframe): Promise<void> {
    try {
      const candles = await this.fetchCandles.execute(timeframe);
      this.state.candles = candles;
      this.drawCandles.execute(candles);
      this.drawIndicators.execute(candles, this.state.indicators);
      this.showMessage.execute("");
    } catch (error) {
      this.showMessage.execute(describeLoadError(error));
    }
  }
}
