import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma";
import type { Availability, CategoryView, ProductView } from "../types";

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
    currency: product.currency,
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
}

export async function getCategory(slug: string): Promise<CategoryView | null> {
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
}

export async function getProducts(options?: {
  categorySlug?: string;
  featured?: boolean;
  limit?: number;
  includeInactive?: boolean;
}): Promise<ProductView[]> {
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
}

export async function getProduct(slug: string): Promise<ProductView | null> {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product || !product.active) return null;
  return toProductView(product);
}

export async function getRelatedProducts(product: ProductView, limit = 3): Promise<ProductView[]> {
  const related = await prisma.product.findMany({
    where: {
      active: true,
      categoryId: (await prisma.product.findUnique({ where: { slug: product.slug } }))?.categoryId,
      slug: { not: product.slug },
    },
    include: { category: true },
    orderBy: { sortOrder: "asc" },
    take: limit,
  });
  return related.map(toProductView);
}

export async function getCatalogFacets() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return {
    categories,
    products,
    total: products.length,
    availability: products.reduce<Record<string, number>>((acc, product) => {
      acc[product.availability] = (acc[product.availability] ?? 0) + 1;
      return acc;
    }, {}),
  };
}
