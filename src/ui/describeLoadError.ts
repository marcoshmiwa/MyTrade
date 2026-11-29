import { CandleLoadError } from "../candles/CandleLoadError";

export function describeLoadError(error: unknown): string {
  if (!(error instanceof CandleLoadError)) {
    return `Unexpected error: ${(error as Error).message}`;
  }
  switch (error.reason) {
    case "invalid-key":
      return "Invalid API key. Enter a valid Twelve Data key.";
    case "rate-limit":
      return "Twelve Data rate limit reached (free plan: 8 requests per minute). Try again in a minute.";
    case "network":
      return "Network error: could not reach Twelve Data. Check your connection.";
    case "provider":
      return `Twelve Data error: ${error.message}`;
  }
}
