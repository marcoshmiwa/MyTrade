import { CandleLoadError } from "../candles/CandleLoadError";

export function describeLoadError(error: unknown): string {
  if (!(error instanceof CandleLoadError)) {
    return `Unexpected error: ${(error as Error).message}`;
  }
  switch (error.reason) {
    case "rate-limit":
      return "Binance rate limit reached. Try again in a minute.";
    case "network":
      return "Network error: could not reach Binance. Check your connection.";
    case "provider":
      return `Binance error: ${error.message}`;
  }
}
