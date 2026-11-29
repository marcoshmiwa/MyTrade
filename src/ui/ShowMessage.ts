import type { IShowMessage } from "./IShowMessage";

export class ShowMessage implements IShowMessage {
  constructor(private readonly element: Pick<HTMLElement, "hidden" | "textContent">) {}

  execute(text: string): void {
    this.element.textContent = text;
    this.element.hidden = text === "";
  }
}
