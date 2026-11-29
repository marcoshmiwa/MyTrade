export interface IHttpGet {
  execute(url: string): Promise<unknown>;
}
