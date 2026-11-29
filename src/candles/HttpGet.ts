import { CandleLoadError } from "./CandleLoadError";
import type { IHttpGet } from "./IHttpGet";

export class HttpGet implements IHttpGet {
  constructor(private readonly fetchFn: typeof fetch) {}

  async execute(url: string): Promise<unknown> {
    try {
      const response = await this.fetchFn(url);
      return await response.json();
    } catch (error) {
      throw new CandleLoadError("network", (error as Error).message);
    }
  }
}
