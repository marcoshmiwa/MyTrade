import type { IFetchCandles } from "./candles/IFetchCandles";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IShowChart } from "./IShowChart";
import type { IReadApiKey } from "./settings/IReadApiKey";

export class ShowChart implements IShowChart {
  constructor(
    private readonly readApiKey: IReadApiKey,
    private readonly fetchCandles: IFetchCandles,
    private readonly drawCandles: IDrawCandles,
  ) {}

  async execute(): Promise<void> {
    const apiKey = this.readApiKey.execute();
    if (apiKey === null) {
      return;
    }
    this.drawCandles.execute(await this.fetchCandles.execute(apiKey));
  }
}
