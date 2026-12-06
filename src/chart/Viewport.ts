/** Which candles are visible: indices `from` (inclusive) to `to` (exclusive), each `barSpacing` px wide. */
export type Viewport = {
  from: number;
  to: number;
  barSpacing: number;
};
