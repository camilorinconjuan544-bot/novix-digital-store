import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma";
import { DEFAULT_CURRENCY } from "../money";
import type { Availability, CategoryView, ProductView } from "../types";
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from "../fallback-catalog";

export type ProductWithCategory = Prisma.ProductGetPayload<{ include: { category: true } }>;

export function toProductView(product: ProductWithCategory): ProductView {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    tagline: product.tagline,
    description: product.description,
    modality: product.modality,
    duration: product.duration,
    conditions: product.conditions,
    price: product.price,
    comparePrice: product.comparePrice,
    currency: DEFAULT_CURRENCY,
    availability: product.availability as Availability,
    badge: product.badge,
    accent: product.accent,
    art: product.art,
    featured: product.featured,
    priceVerified: product.priceVerified,
    category: { slug: product.category.slug, name: product.category.name },
  };
}

export async function getCategories(): Promise<CategoryView[]> {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { products: { where: { active: true } } } } },
    });
    return categories.map((category) => ({
      slug: category.slug,
      name: category.name,
      tagline: category.tagline,
      description: category.description,
      accent: category.accent,
      art: category.art,
      productCount: category._count.products,
    }));
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export async function getCategory(slug: string): Promise<CategoryView | null> {
  try {
    const category = await prisma.category.findUnique({
      where: { slug },
      include: { _count: { select: { products: { where: { active: true } } } } },
    });
    if (!category) return null;
    return {
      slug: category.slug,
      name: category.name,
      tagline: category.tagline,
      description: category.description,
      accent: category.accent,
      art: category.art,
      productCount: category._count.products,
    };
  } catch {
    return FALLBACK_CATEGORIES.find((category) => category.slug === slug) ?? null;
  }
}

export async function getProducts(options?: {
  categorySlug?: string;
  featured?: boolean;
  limit?: number;
  includeInactive?: boolean;
}): Promise<ProductView[]> {
  try {
    const products = await prisma.product.findMany({
      where: {
        ...(options?.includeInactive ? {} : { active: true }),
        ...(options?.featured ? { featured: true } : {}),
        ...(options?.categorySlug ? { category: { slug: options.categorySlug } } : {}),
      },
      include: { category: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      ...(options?.limit ? { take: options.limit } : {}),
    });
    return products.map(toProductView);
  } catch {
    let products = FALLBACK_PRODUCTS;
    if (options?.categorySlug) {
      products = products.filter((product) => product.category.slug === options.categorySlug);
    }
    if (options?.featured) {
      products = products.filter((product) => product.featured);
    }
    if (options?.limit) {
      products = products.slice(0, options.limit);
    }
    return products;
  }
}

export async function getProduct(slug: string): Promise<ProductView | null> {
  try {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: { category: true },
    });
    if (!product || !product.active) return null;
    return toProductView(product);
  } catch {
    return FALLBACK_PRODUCTS.find((product) => product.slug === slug) ?? null;
  }
}

export async function getRelatedProducts(product: ProductView, limit = 3): Promise<ProductView[]> {
  try {
    const related = await prisma.product.findMany({
      where: {
        active: true,
        slug: { not: product.slug },
        category: { slug: product.category.slug },
      },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
      take: limit,
    });
    return related.map(toProductView);
  } catch {
    return FALLBACK_PRODUCTS.filter(
      (item) => item.slug !== product.slug && item.category.slug === product.category.slug,
    ).slice(0, limit);
  }
}
