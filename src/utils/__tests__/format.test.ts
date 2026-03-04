import { describe, expect, it } from "vitest";
import {
  clampPercentage,
  formatCurrency,
  formatPercentage,
  getMonthKey
} from "../format";

describe("format utilities", () => {
  it("formats currency", () => {
    expect(formatCurrency(1234.56)).toContain("1");
  });

  it("clamps percentage between 0 and 100", () => {
    expect(clampPercentage(-10)).toBe(0);
    expect(clampPercentage(50)).toBe(50);
    expect(clampPercentage(150)).toBe(100);
  });

  it("formats percentage", () => {
    expect(formatPercentage(33.4)).toBe("33%");
  });

  it("creates month keys", () => {
    const key = getMonthKey("2024-08-15T00:00:00.000Z");
    expect(key.startsWith("2024-")).toBe(true);
  });
}
