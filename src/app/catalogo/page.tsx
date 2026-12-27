import type { Metadata } from "next";
import Link from "next/link";
import { AbstractArt } from "@/components/brand/AbstractArt";
import { CatalogExplorer } from "@/components/shop/CatalogExplorer";
import { Icon } from "@/components/ui/Icon";
import { SITE_URL, STORE_NAME } from "@/lib/constants";
import { getCategories, getProducts } from "@/lib/services/catalog";

export const revalidate = 300;

import { ogImage } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Catálogo de entretenimiento digital",
  description:
    "Catálogo completo de NØVIX: streaming, música, anime y herramientas digitales. Revisa modalidad, duración, condiciones y disponibilidad antes de comprar.",
  alternates: { canonical: "/catalogo" },
  openGraph: {
    title: "Catálogo — NØVIX DIGITAL STORE",
    description:
      "Streaming, música, anime y herramientas digitales con información completa y precios claros.",
    url: `${SITE_URL}/catalogo`,
    images: ogImage("Catálogo", "CATÁLOGO DIGITAL"),
  },
};

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ q }, products, categories] = await Promise.all([searchParams, getProducts(), getCategories()]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_70%_0%,rgba(76,29,149,0.28),transparent_60%)]" />
        <div className="container-nx relative py-14 md:py-20">
          <nav
            aria-label="Ruta de navegación"
            className="mb-6 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35"
          >
            <Link href="/" className="transition hover:text-bone">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-bone/70">Catálogo</span>
          </nav>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow text-acid">Catálogo NØVIX</span>
              <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.6rem)] text-bone">
                Todo el
                <br />
                <span className="text-neon">entretenimiento</span>.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/55 md:text-base">
                {products.length} servicios activos en {categories.length} categorías. Cada ficha
                incluye modalidad de activación, duración, condiciones y disponibilidad real.
              </p>
            </div>
            <div className="grid w-full max-w-md grid-cols-2 gap-px border border-line bg-line">
              {categories.map((category, index) => (
                <Link
                  key={category.slug}
                  href={`/${category.slug}`}
                  className="group relative flex items-center justify-between gap-2 overflow-hidden bg-surface px-3 py-3 transition hover:bg-surface-2"
                >
                  <span className="absolute inset-0 opacity-30">
                    <AbstractArt motif={category.art} accent={index % 2 === 0 ? "#A78BFA" : "#4C1D95"} dense />
                  </span>
                  <span className="relative z-10">
                    <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/40">
                      {String(category.productCount ?? 0).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-bone">
                      {category.name}
                    </span>
                  </span>
                  <Icon
                    name="arrowUpRight"
                    size={14}
                    className="relative z-10 text-bone/30 transition group-hover:text-acid"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CatalogExplorer products={products} categories={categories} initialQuery={q} />

      <section className="border-t border-line bg-surface">
        <div className="container-nx grid gap-8 py-14 md:grid-cols-3">
          {[
            {
              title: "Compra sin registro",
              text: "Solo necesitamos nombre, correo y WhatsApp para dar seguimiento al pedido.",
              icon: "lock" as const,
            },
            {
              title: "Sin contraseñas",
              text: "La activación se hace sobre tu cuenta. NØVIX nunca solicita tus credenciales.",
              icon: "shield" as const,
            },
            {
              title: "Confirmación humana",
              text: "Cada pedido lo revisa una persona antes de confirmar disponibilidad y pago.",
              icon: "headset" as const,
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-acid">
                <Icon name={item.icon} size={18} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-bone">{item.title}</h2>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-bone/45">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="container-nx border-t border-line py-6 font-mono text-[0.55rem] leading-relaxed tracking-[0.05em] text-bone/25">
          Las marcas de las plataformas pertenecen a sus titulares. {STORE_NAME} no está afiliado ni
          patrocinado por ellas. Los precios marcados como referencia se confirman antes de pagar.
        </p>
      </section>
    </>
  );
}
