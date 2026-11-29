export type TimeSeriesValue = {
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
};

export type TimeSeriesResponse =
  | { status: "ok"; values: TimeSeriesValue[] }
  | { status: "error"; code: number; message: string };
