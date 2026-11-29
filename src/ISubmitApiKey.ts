import type { Timeframe } from "./candles/Timeframe";

export interface ISubmitApiKey {
  execute(apiKey: string, timeframe: Timeframe): Promise<void>;
}
