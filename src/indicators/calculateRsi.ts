import { rsiFromAverages } from "./rsiFromAverages";

export function calculateRsi(closes: number[], period: number): (number | null)[] {
  const result: (number | null)[] = closes.map(() => null);
  if (closes.length <= period) {
    return result;
  }
  let avgGain = 0;
  let avgLoss = 0;
  for (let index = 1; index <= period; index++) {
    const change = closes[index] - closes[index - 1];
    avgGain += Math.max(change, 0) / period;
    avgLoss += Math.max(-change, 0) / period;
  }
  result[period] = rsiFromAverages(avgGain, avgLoss);
  for (let index = period + 1; index < closes.length; index++) {
    const change = closes[index] - closes[index - 1];
    avgGain = (avgGain * (period - 1) + Math.max(change, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-change, 0)) / period;
    result[index] = rsiFromAverages(avgGain, avgLoss);
  }
  return result;
}
