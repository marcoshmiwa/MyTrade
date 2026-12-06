const STEPS = [1, 2, 2.5, 5, 10];

export function niceTicks(min: number, max: number, maxCount: number): number[] {
  if (!(max > min) || maxCount < 1) {
    return [];
  }
  const rawStep = (max - min) / maxCount;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = STEPS.map((multiple) => multiple * magnitude).find((candidate) => candidate >= rawStep)!;
  const ticks: number[] = [];
  for (let k = Math.ceil(min / step - 1e-9); k * step <= max + step * 1e-9; k++) {
    ticks.push(Math.round(k * step * 1e8) / 1e8);
  }
  return ticks;
}
