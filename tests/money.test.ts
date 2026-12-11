import { describe, expect, it } from "vitest";
import { discountPercent, formatMoney, formatMoneyShort } from "@/lib/money";

describe("formatMoney", () => {
  it("formats cents as COP without decimals", () => {
    const formatted = formatMoney(4500000);
    expect(formatted).toContain("$");
    expect(formatted).toContain("45.000");
    expect(formatted).not.toContain(",");
  });

  it("supports other currencies", () => {
    expect(formatMoney(1000, "USD")).toContain("10");
  });
});

describe("formatMoneyShort", () => {
  it("groups thousands for whole amounts", () => {
    expect(formatMoneyShort(4500000)).toBe("45.000");
  });

  it("keeps cents when they are meaningful", () => {
    expect(formatMoneyShort(30624)).toBe("306,24");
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
    expect(discountPercent(4200000, 5200000)).toBe(19);
  });
});
