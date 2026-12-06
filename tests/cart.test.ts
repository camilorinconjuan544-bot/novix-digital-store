import { describe, expect, it } from "vitest";
import { addItem, comboPrice, computeTotals, MAX_QUANTITY, removeItem, updateQuantity } from "@/lib/cart";
import type { CartItem } from "@/lib/types";

const netflix: CartItem = {
  slug: "netflix",
  name: "Netflix",
  price: 21900,
  quantity: 1,
  modality: "Activación en tu cuenta",
  duration: "30 días",
  accent: "#E50914",
  art: "grid",
  priceVerified: true,
  categoryName: "Streaming",
};

const spotify: CartItem = {
  slug: "spotify-premium",
  name: "Spotify Premium",
  price: 12900,
  quantity: 1,
  modality: "Activación en tu cuenta",
  duration: "30 días",
  accent: "#1DB954",
  art: "wave",
  priceVerified: true,
  categoryName: "Música",
};

describe("cart addItem", () => {
  it("adds a new line", () => {
    const result = addItem([], netflix);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ slug: "netflix", quantity: 1 });
  });

  it("merges quantities of the same product", () => {
    const result = addItem([netflix], { ...spotify, slug: netflix.slug }, 2);
    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(3);
  });

  it("caps quantity at MAX_QUANTITY", () => {
    const result = addItem([{ ...netflix, quantity: MAX_QUANTITY }], netflix, 3);
    expect(result[0].quantity).toBe(MAX_QUANTITY);
  });

  it("never creates a line below 1 unit", () => {
    const result = addItem([], netflix, 0);
    expect(result[0].quantity).toBe(1);
  });
});

describe("cart updates", () => {
  it("updates quantity", () => {
    const result = updateQuantity([netflix], "netflix", 4);
    expect(result[0].quantity).toBe(4);
  });

  it("removes the line when quantity reaches zero", () => {
    expect(updateQuantity([netflix], "netflix", 0)).toHaveLength(0);
  });

  it("removes by slug without touching other lines", () => {
    const result = removeItem([netflix, spotify], "netflix");
    expect(result.map((item) => item.slug)).toEqual(["spotify-premium"]);
  });
});

describe("computeTotals", () => {
  it("sums subtotal and units", () => {
    const totals = computeTotals([netflix, { ...spotify, quantity: 2 }]);
    expect(totals).toEqual({ subtotal: 47700, discount: 0, total: 47700, count: 3 });
  });

  it("applies the discount", () => {
    const totals = computeTotals([netflix], 2190);
    expect(totals.total).toBe(19710);
    expect(totals.discount).toBe(2190);
  });

  it("clamps discounts to the subtotal and ignores negatives", () => {
    expect(computeTotals([netflix], 999999).total).toBe(0);
    expect(computeTotals([netflix], -500).discount).toBe(0);
  });
});

describe("comboPrice", () => {
  it("computes savings from a percentage", () => {
    const { total, savings } = comboPrice(34800, 12);
    expect(total).toBe(30624);
    expect(savings).toBe(4176);
  });

  it("clamps percentages into a safe range", () => {
    expect(comboPrice(10000, -10).total).toBe(10000);
    expect(comboPrice(10000, 500).total).toBe(1000);
  });
});
