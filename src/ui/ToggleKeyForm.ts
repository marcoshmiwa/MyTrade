import type { IToggleKeyForm } from "./IToggleKeyForm";

export class ToggleKeyForm implements IToggleKeyForm {
  constructor(private readonly form: Pick<HTMLElement, "hidden">) {}

  execute(visible: boolean): void {
    this.form.hidden = !visible;
  }
}
