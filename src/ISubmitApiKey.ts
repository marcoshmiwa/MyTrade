export interface ISubmitApiKey {
  execute(apiKey: string): Promise<void>;
}
