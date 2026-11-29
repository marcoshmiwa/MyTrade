export function calculateSma(closes: number[], period: number): (number | null)[] {
  let sum = 0;
  return closes.map((close, index) => {
    sum += close;
    if (index >= period) {
      sum -= closes[index - period];
    }
    return index >= period - 1 ? sum / period : null;
  });
}
