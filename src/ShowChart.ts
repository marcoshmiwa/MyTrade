import { CandleLoadError } from "./candles/CandleLoadError";
import type { ChartState } from "./ChartState";
import type { IFetchCandles } from "./candles/IFetchCandles";
import type { Timeframe } from "./candles/Timeframe";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { IShowChart } from "./IShowChart";
import type { IReadApiKey } from "./settings/IReadApiKey";
import { describeLoadError } from "./ui/describeLoadError";
import type { IShowMessage } from "./ui/IShowMessage";
import type { IToggleKeyForm } from "./ui/IToggleKeyForm";

export class ShowChart implements IShowChart {
  constructor(
    private readonly readApiKey: IReadApiKey,
    private readonly fetchCandles: IFetchCandles,
    private readonly drawCandles: IDrawCandles,
    private readonly toggleKeyForm: IToggleKeyForm,
    private readonly showMessage: IShowMessage,
    private readonly state: ChartState,
    private readonly drawIndicators: IDrawIndicators,
  ) {}

  async execute(timeframe: Timeframe): Promise<void> {
    const apiKey = this.readApiKey.execute();
    if (apiKey === null) {
      this.toggleKeyForm.execute(true);
      return;
    }
    this.toggleKeyForm.execute(false);
    try {
      const candles = await this.fetchCandles.execute(apiKey, timeframe);
      this.state.candles = candles;
      this.drawCandles.execute(candles);
      this.drawIndicators.execute(candles, this.state.indicators);
      this.showMessage.execute("");
    } catch (error) {
      this.showMessage.execute(describeLoadError(error));
      if (error instanceof CandleLoadError && error.reason === "invalid-key") {
        this.toggleKeyForm.execute(true);
      }
    }
  }
}
