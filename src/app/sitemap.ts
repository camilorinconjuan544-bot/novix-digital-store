import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/catalogo", "/streaming", "/musica", "/anime", "/digital", "/combos", "/faq", "/contacto", "/terminos", "/privacidad"];

  const [products, combos] = await Promise.all([
    prisma.product.findMany({ where: { active: true }, select: { slug: true, updatedAt: true } }),
    prisma.combo.findMany({ select: { slug: true, updatedAt: true } }),
  ]);

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: route === "" ? 1 : route === "/catalogo" ? 0.9 : 0.7,
    })),
    ...products.map((product) => ({
      url: `${SITE_URL}/producto/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...combos.map((combo) => ({
      url: `${SITE_URL}/combos#${combo.slug}`,
      lastModified: combo.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
