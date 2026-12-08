"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { addItem as addToCart, comboPrice, computeTotals, removeItem, updateQuantity } from "@/lib/cart";
import type { CartItem, CartTotals } from "@/lib/types";
import { track } from "@/lib/track";

export type CartCombo = {
  slug: string;
  name: string;
  discountPercent: number;
  productSlugs: string[];
};

type ToastState = { id: number; message: string; tone: "success" | "info" | "error" } | null;

type CartContextValue = {
  items: CartItem[];
  totals: CartTotals;
  combo: CartCombo | null;
  hydrated: boolean;
  isOpen: boolean;
  lastAdded: string | null;
  toast: ToastState;
  add: (item: Omit<CartItem, "quantity">, options?: { quantity?: number; open?: boolean }) => void;
  applyCombo: (combo: CartCombo, items: Omit<CartItem, "quantity">[]) => void;
  removeCombo: () => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  notify: (message: string, tone?: "success" | "info" | "error") => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "novix.cart.v2";

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

function isCombo(value: unknown): value is CartCombo {
  if (!value || typeof value !== "object") return false;
  const combo = value as Record<string, unknown>;
  return (
    typeof combo.slug === "string" &&
    typeof combo.name === "string" &&
    typeof combo.discountPercent === "number" &&
    Array.isArray(combo.productSlugs)
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [combo, setCombo] = useState<CartCombo | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  /* eslint-disable react-hooks/set-state-in-effect -- hidratación inicial del carrito desde localStorage */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          const data = parsed as { items?: unknown; combo?: unknown };
          if (Array.isArray(data.items)) setItems(data.items.filter(isCartItem));
          if (isCombo(data.combo)) setCombo(data.combo);
        }
      }
    } catch {
      // Carrito corrupto o almacenamiento bloqueado: se inicia vacío.
    }
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, combo }));
    } catch {
      // Sin persistencia disponible; el carrito sigue funcionando en memoria.
    }
  }, [items, combo, hydrated]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const notify = useCallback((message: string, tone: "success" | "info" | "error" = "success") => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const add = useCallback<CartContextValue["add"]>(
    (item, options) => {
      setItems((current) => addToCart(current, item, options?.quantity ?? 1));
      setLastAdded(item.slug);
      track("add_to_cart", { productSlug: item.slug, value: item.price });
      notify(`${item.name} agregado al carrito`);
      if (options?.open !== false) setIsOpen(true);
      window.setTimeout(() => setLastAdded(null), 1400);
    },
    [notify],
  );

  const applyCombo = useCallback<CartContextValue["applyCombo"]>(
    (nextCombo, comboItems) => {
      setItems((current) => {
        let next = current;
        for (const item of comboItems) next = addToCart(next, item, 1);
        return next;
      });
      setCombo(nextCombo);
      notify(`${nextCombo.name} agregado con ${nextCombo.discountPercent}% de ahorro`);
      setIsOpen(true);
      track("add_to_cart", { productSlug: nextCombo.slug, value: 0 });
    },
    [notify],
  );

  const removeCombo = useCallback(() => setCombo(null), []);

  const setQuantity = useCallback(
    (slug: string, quantity: number) => {
      setItems((current) => {
        const next = updateQuantity(current, slug, quantity);
        if (combo && !next.some((item) => combo.productSlugs.includes(item.slug))) {
          setCombo(null);
        }
        return next;
      });
    },
    [combo],
  );

  const remove = useCallback(
    (slug: string) => {
      setItems((current) => {
        const next = removeItem(current, slug);
        if (combo && combo.productSlugs.includes(slug)) setCombo(null);
        return next;
      });
    },
    [combo],
  );

  const clear = useCallback(() => {
    setItems([]);
    setCombo(null);
  }, []);

  const totals = useMemo(() => {
    const base = computeTotals(items);
    if (!combo) return base;
    const eligible = items
      .filter((item) => combo.productSlugs.includes(item.slug))
      .reduce((sum, item) => sum + item.price * Math.min(item.quantity, 1), 0);
    if (eligible <= 0) return base;
    // Misma función que el servidor para que el total mostrado no difiera del
    // total guardado por redondeos distintos.
    const { savings } = comboPrice(eligible, combo.discountPercent);
    return computeTotals(items, savings);
  }, [items, combo]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      combo,
      hydrated,
      isOpen,
      lastAdded,
      toast,
      add,
      applyCombo,
      removeCombo,
      setQuantity,
      remove,
      clear,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      notify,
    }),
    [
      items,
      totals,
      combo,
      hydrated,
      isOpen,
      lastAdded,
      toast,
      add,
      applyCombo,
      removeCombo,
      setQuantity,
      remove,
      clear,
      notify,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}
