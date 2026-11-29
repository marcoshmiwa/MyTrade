import type { IFetchCandles } from "./candles/IFetchCandles";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IShowChart } from "./IShowChart";
import type { IReadApiKey } from "./settings/IReadApiKey";
import type { IToggleKeyForm } from "./ui/IToggleKeyForm";

export class ShowChart implements IShowChart {
  constructor(
    private readonly readApiKey: IReadApiKey,
    private readonly fetchCandles: IFetchCandles,
    private readonly drawCandles: IDrawCandles,
    private readonly toggleKeyForm: IToggleKeyForm,
  ) {}

  async execute(): Promise<void> {
    const apiKey = this.readApiKey.execute();
    if (apiKey === null) {
      this.toggleKeyForm.execute(true);
      return;
    }
    this.toggleKeyForm.execute(false);
    this.drawCandles.execute(await this.fetchCandles.execute(apiKey));
  }
}
