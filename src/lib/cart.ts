import type { CartItem, CartTotals } from "./types";

export const MAX_QUANTITY = 5;

export function addItem(items: CartItem[], item: Omit<CartItem, "quantity">, quantity = 1): CartItem[] {
  const existing = items.find((entry) => entry.slug === item.slug);
  if (existing) {
    return items.map((entry) =>
      entry.slug === item.slug
        ? { ...entry, quantity: Math.min(MAX_QUANTITY, entry.quantity + quantity) }
        : entry,
    );
  }
  return [...items, { ...item, quantity: Math.min(MAX_QUANTITY, Math.max(1, quantity)) }];
}

export function updateQuantity(items: CartItem[], slug: string, quantity: number): CartItem[] {
  if (quantity <= 0) return removeItem(items, slug);
  return items.map((entry) =>
    entry.slug === slug ? { ...entry, quantity: Math.min(MAX_QUANTITY, quantity) } : entry,
  );
}

export function removeItem(items: CartItem[], slug: string): CartItem[] {
  return items.filter((entry) => entry.slug !== slug);
}

export function computeTotals(items: CartItem[], discount = 0): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const safeDiscount = Math.max(0, Math.min(discount, subtotal));
  return { subtotal, discount: safeDiscount, total: subtotal - safeDiscount, count };
}

export function comboPrice(subtotal: number, discountPercent: number): { total: number; savings: number } {
  const percent = Math.max(0, Math.min(90, discountPercent));
  const total = Math.round(subtotal * (1 - percent / 100));
  return { total, savings: subtotal - total };
}
