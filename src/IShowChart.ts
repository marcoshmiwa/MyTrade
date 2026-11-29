import type { Timeframe } from "./candles/Timeframe";

export interface IShowChart {
  execute(timeframe: Timeframe): Promise<void>;
}
