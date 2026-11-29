import type { ISaveApiKey } from "./ISaveApiKey";

export class SaveApiKey implements ISaveApiKey {
  constructor(private readonly storage: Pick<Storage, "setItem">) {}

  execute(apiKey: string): void {
    this.storage.setItem("mytrade.apiKey", apiKey.trim());
  }
}
