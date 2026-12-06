/** An indicator line on the own chart: one value (or null) per candle. */
export type ChartLine = {
  label: string;
  color: string;
  values: (number | null)[];
};
