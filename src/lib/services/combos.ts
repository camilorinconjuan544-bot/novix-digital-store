import { prisma } from "../prisma";
import { comboPrice } from "../cart";
import type { ComboView } from "../types";
import { toProductView } from "./catalog";
import { FALLBACK_COMBOS } from "../fallback-catalog";

export async function getCombos(options?: { includeInactive?: boolean }): Promise<ComboView[]> {
  try {
    const combos = await prisma.combo.findMany({
    where: options?.includeInactive ? {} : { active: true },
    orderBy: { sortOrder: "asc" },
  });

  if (combos.length === 0) return [];

  const allSlugs = Array.from(
    new Set(combos.flatMap((combo) => JSON.parse(combo.productSlugs) as string[])),
  );

  const products = await prisma.product.findMany({
    where: { slug: { in: allSlugs } },
    include: { category: true },
  });
  const productMap = new Map(products.map((product) => [product.slug, toProductView(product)]));

  const now = Date.now();

  return combos.map((combo) => {
    const slugs = (JSON.parse(combo.productSlugs) as string[]) ?? [];
    const comboProducts = slugs
      .map((slug) => productMap.get(slug))
      .filter((product): product is NonNullable<typeof product> => Boolean(product));
    const subtotal = comboProducts.reduce((sum, product) => sum + product.price, 0);
    const { total, savings } = comboPrice(subtotal, combo.discountPercent);
    const withinWindow =
      (!combo.startsAt || combo.startsAt.getTime() <= now) &&
      (!combo.endsAt || combo.endsAt.getTime() >= now);
    const available =
      combo.active &&
      withinWindow &&
      comboProducts.length === slugs.length &&
      comboProducts.every((product) => product.availability !== "sold_out");

      return {
        id: combo.id,
        slug: combo.slug,
        name: combo.name,
        tagline: combo.tagline,
        description: combo.description,
        accent: combo.accent,
        art: combo.art,
        discountPercent: combo.discountPercent,
        startsAt: combo.startsAt?.toISOString() ?? null,
        endsAt: combo.endsAt?.toISOString() ?? null,
        products: comboProducts,
        subtotal,
        total,
        savings,
        available,
      };
    });
  } catch {
    return FALLBACK_COMBOS;
  }
}

export async function getCombo(slug: string): Promise<ComboView | null> {
  const combos = await getCombos();
  return combos.find((combo) => combo.slug === slug) ?? null;
}

/** Descuento aplicable cuando el carrito contiene todos los productos del combo. */
export async function resolveComboDiscount(
  comboSlug: string,
  items: { slug: string; price: number; quantity: number }[],
): Promise<{ discount: number; comboName: string } | null> {
  try {
    const combo = await prisma.combo.findUnique({ where: { slug: comboSlug } });
    if (!combo || !combo.active) return null;

    const now = Date.now();
    if (combo.startsAt && combo.startsAt.getTime() > now) return null;
    if (combo.endsAt && combo.endsAt.getTime() < now) return null;

    const slugs = JSON.parse(combo.productSlugs) as string[];
    const cartSlugs = new Set(items.map((item) => item.slug));
    const containsAll = slugs.every((slug) => cartSlugs.has(slug));
    if (!containsAll) return null;

    const eligibleSubtotal = items
      .filter((item) => slugs.includes(item.slug))
      .reduce((sum, item) => sum + item.price * Math.min(item.quantity, 1), 0);

    const { savings } = comboPrice(eligibleSubtotal, combo.discountPercent);
    return { discount: savings, comboName: combo.name };
  } catch {
    return null;
  }
}
