import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

// Se genera por petición: el build no depende de la base de datos y el sitemap
// refleja altas y bajas del catálogo sin esperar a un redeploy.
export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  "",
  "/catalogo",
  "/streaming",
  "/musica",
  "/anime",
  "/digital",
  "/combos",
  "/faq",
  "/contacto",
  "/terminos",
  "/privacidad",
];

function staticEntries(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1 : route === "/catalogo" ? 0.9 : 0.7,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const [products, combos] = await Promise.all([
      prisma.product.findMany({ where: { active: true }, select: { slug: true, updatedAt: true } }),
      prisma.combo.findMany({ select: { slug: true, updatedAt: true } }),
    ]);

    return [
      ...staticEntries(),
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
  } catch (error) {
    // Un sitemap incompleto es mejor que un 500 para los rastreadores.
    console.error("sitemap: no se pudo consultar el catálogo", error);
    return staticEntries();
  }
}
