import { describe, expect, it } from "vitest";
import { ToggleKeyForm } from "./ToggleKeyForm";

describe("ToggleKeyForm", () => {
  it("shows the form", () => {
    const form = { hidden: true };
    new ToggleKeyForm(form).execute(true);
    expect(form.hidden).toBe(false);
  });

  it("hides the form", () => {
    const form = { hidden: false };
    new ToggleKeyForm(form).execute(false);
    expect(form.hidden).toBe(true);
  });
});
