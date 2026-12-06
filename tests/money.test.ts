import { describe, expect, it } from "vitest";
import { discountPercent, formatMoney, formatMoneyShort } from "@/lib/money";

describe("formatMoney", () => {
  it("formats cents as MXN currency", () => {
    expect(formatMoney(21900)).toContain("219");
    expect(formatMoney(21900)).toContain("$");
  });

  it("keeps two decimals", () => {
    expect(formatMoney(30624)).toMatch(/306[.,]24/);
  });

  it("supports other currencies", () => {
    expect(formatMoney(1000, "USD")).toContain("10");
  });
});

describe("formatMoneyShort", () => {
  it("drops decimals for whole amounts", () => {
    expect(formatMoneyShort(21900)).toBe("219");
  });

  it("keeps decimals when they are meaningful", () => {
    expect(formatMoneyShort(30624)).toMatch(/306[.,]24/);
  });
});

describe("discountPercent", () => {
  it("returns null without a reference price", () => {
    expect(discountPercent(21900, null)).toBeNull();
  });

  it("returns null when there is no real discount", () => {
    expect(discountPercent(21900, 21900)).toBeNull();
    expect(discountPercent(21900, 19900)).toBeNull();
  });

  it("rounds the discount percentage", () => {
    expect(discountPercent(21900, 29900)).toBe(27);
  });
});
