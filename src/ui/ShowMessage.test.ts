import { describe, expect, it } from "vitest";
import { ShowMessage } from "./ShowMessage";

describe("ShowMessage", () => {
  it("shows the text", () => {
    const element = { hidden: true, textContent: "" };
    new ShowMessage(element).execute("Network error");
    expect(element).toEqual({ hidden: false, textContent: "Network error" });
  });

  it("hides the element for empty text", () => {
    const element = { hidden: false, textContent: "old" };
    new ShowMessage(element).execute("");
    expect(element).toEqual({ hidden: true, textContent: "" });
  });
});
