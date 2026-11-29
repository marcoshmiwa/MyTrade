import type { IHttpGet } from "./IHttpGet";

export class HttpGet implements IHttpGet {
  constructor(private readonly fetchFn: typeof fetch) {}

  async execute(url: string): Promise<unknown> {
    const response = await this.fetchFn(url);
    return response.json();
  }
}
