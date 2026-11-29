import { describe, expect, it } from "vitest";
import { toUtcSeconds } from "./toUtcSeconds";

describe("toUtcSeconds", () => {
  it("treats a date-only value as midnight UTC", () => {
    expect(toUtcSeconds("2026-11-27")).toBe(Date.UTC(2026, 10, 27) / 1000);
  });

  it("treats a date-time value as UTC", () => {
    expect(toUtcSeconds("2026-11-29 20:00:00")).toBe(Date.UTC(2026, 10, 29, 20) / 1000);
  });
});
