import type { Timeframe } from "./candles/Timeframe";
import type { IShowChart } from "./IShowChart";
import type { ISubmitApiKey } from "./ISubmitApiKey";
import type { ISaveApiKey } from "./settings/ISaveApiKey";

export class SubmitApiKey implements ISubmitApiKey {
  constructor(
    private readonly saveApiKey: ISaveApiKey,
    private readonly showChart: IShowChart,
  ) {}

  async execute(apiKey: string, timeframe: Timeframe): Promise<void> {
    this.saveApiKey.execute(apiKey);
    await this.showChart.execute(timeframe);
  }
}
