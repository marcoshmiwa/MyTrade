import { describe, expect, it } from "vitest";
import { priceToY } from "./priceToY";

const range = { min: 100, max: 200 };
const plot = { left: 0, top: 20, width: 800, height: 400 };

describe("priceToY", () => {
  it("maps the top of the range to the top of the plot", () => {
    expect(priceToY(200, range, plot)).toBe(20);
  });

  it("maps the bottom of the range to the bottom of the plot", () => {
    expect(priceToY(100, range, plot)).toBe(420);
  });

  it("maps the middle of the range to the middle of the plot", () => {
    expect(priceToY(150, range, plot)).toBe(220);
  });
});
