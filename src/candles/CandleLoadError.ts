export type CandleLoadErrorReason = "invalid-key" | "rate-limit" | "network" | "provider";

export class CandleLoadError extends Error {
  constructor(
    readonly reason: CandleLoadErrorReason,
    message: string,
  ) {
    super(message);
    this.name = "CandleLoadError";
  }
}
