export function calculateEma(closes: number[], period: number): (number | null)[] {
  const alpha = 2 / (period + 1);
  const result: (number | null)[] = closes.map(() => null);
  if (closes.length < period) {
    return result;
  }
  let ema = closes.slice(0, period).reduce((sum, close) => sum + close, 0) / period;
  result[period - 1] = ema;
  for (let index = period; index < closes.length; index++) {
    ema += alpha * (closes[index] - ema);
    result[index] = ema;
  }
  return result;
}
