import type { IReadApiKey } from "./IReadApiKey";

export class ReadApiKey implements IReadApiKey {
  constructor(private readonly storage: Pick<Storage, "getItem">) {}

  execute(): string | null {
    return this.storage.getItem("mytrade.apiKey") || null;
  }
}
