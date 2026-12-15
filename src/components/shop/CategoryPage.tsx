import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AbstractArt } from "@/components/brand/AbstractArt";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { CatalogExplorer } from "@/components/shop/CatalogExplorer";
import { Icon } from "@/components/ui/Icon";
import { SITE_URL, STORE_NAME } from "@/lib/constants";
import { getCategories, getCategory, getProducts } from "@/lib/services/catalog";

export async function categoryMetadata(slug: string): Promise<Metadata> {
  const category = await getCategory(slug);
  if (!category) return { title: "Categoría no encontrada" };
  return {
    title: `${category.name} — Suscripciones y servicios digitales`,
    description: `${category.tagline} ${category.description}`.slice(0, 158),
    alternates: { canonical: `/${category.slug}` },
    openGraph: {
      title: `${category.name} — ${STORE_NAME}`,
      description: category.tagline,
      url: `${SITE_URL}/${category.slug}`,
    },
  };
}

const COPY: Record<string, { eyebrow: string; bullets: string[]; mascot: "headphones" | "controller" | "main" | "promo" }> = {
  streaming: {
    eyebrow: "Video bajo demanda",
    bullets: [
      "Activación sobre tu propia cuenta, sin compartir contraseñas.",
      "Planes y duración confirmados antes de pagar.",
      "Soporte por WhatsApp durante la activación.",
    ],
    mascot: "controller",
  },
  musica: {
    eyebrow: "Audio sin interrupciones",
    bullets: [
      "Suscripciones individuales aplicadas a tu cuenta.",
      "Calidad y funciones según el plan vigente del proveedor.",
      "Te avisamos si el plan cambia antes de renovar.",
    ],
    mascot: "headphones",
  },
  anime: {
    eyebrow: "Simulcast y catálogo",
    bullets: [
      "Acceso a catálogo y estrenos de temporada.",
      "Disponibilidad de simulcast según el calendario del proveedor.",
      "Descargas offline cuando el plan lo permite.",
    ],
    mascot: "main",
  },
  digital: {
    eyebrow: "Herramientas y productividad",
    bullets: [
      "Licencias asignadas a la cuenta del cliente.",
      "Sin acceso a tus conversaciones ni datos internos.",
      "Condiciones del proveedor visibles en cada ficha.",
    ],
    mascot: "promo",
  },
};

export async function CategoryPage({ slug }: { slug: string }) {
  const [category, products, categories] = await Promise.all([
    getCategory(slug),
    getProducts({ categorySlug: slug }),
    getCategories(),
  ]);

  if (!category) notFound();
  const copy = COPY[slug] ?? COPY.streaming;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: `radial-gradient(80% 90% at 75% 0%, ${category.accent}33, transparent 62%)` }}
        />
        <div className="container-nx relative grid gap-8 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-16">
          <div>
            <nav
              aria-label="Ruta de navegación"
              className="mb-6 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35"
            >
              <Link href="/" className="transition hover:text-bone">
                Inicio
              </Link>
              <span>/</span>
              <Link href="/catalogo" className="transition hover:text-bone">
                Catálogo
              </Link>
              <span>/</span>
              <span className="text-bone/70">{category.name}</span>
            </nav>
            <span className="eyebrow" style={{ color: category.accent }}>
              {copy.eyebrow}
            </span>
            <h1 className="display mt-4 text-[clamp(3rem,8vw,6rem)] text-bone">{category.name}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/60">
              {category.description}
            </p>
            <ul className="mt-6 space-y-2">
              {copy.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-bone/60">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-acid" />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/combos"
                className="chamfer-sm flex h-11 items-center gap-2 bg-acid px-5 font-semibold uppercase tracking-[0.14em] text-bone transition hover:bg-[#db2777]"
              >
                Ver combos
                <Icon name="arrowRight" size={15} />
              </Link>
              <Link
                href="/faq"
                className="chamfer-sm flex h-11 items-center gap-2 border border-bone/20 px-5 font-semibold uppercase tracking-[0.14em] text-bone/80 transition hover:border-electric/60 hover:text-electric"
              >
                Preguntas frecuentes
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[360px]">
            <div className="absolute inset-0 opacity-70">
              <AbstractArt motif={category.art} accent={category.accent} dense />
            </div>
            <MascotSignal className="relative z-10 w-full" label="NØVA, mascota de NØVIX" />
          </div>
        </div>
      </section>

      <div className="container-nx flex flex-wrap gap-2 py-5">
        {categories.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}`}
            className={`chamfer-sm border px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition ${
              item.slug === slug
                ? "border-acid bg-acid text-bone"
                : "border-line text-bone/55 hover:border-bone/40 hover:text-bone"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <CatalogExplorer products={products} categories={categories} lockedCategory={slug} />

      <section className="border-t border-line bg-surface">
        <div className="container-nx flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="display text-3xl text-bone">¿No sabes cuál elegir?</h2>
            <p className="mt-2 max-w-md text-sm text-bone/50">
              Escríbenos y te ayudamos a comparar modalidades, duración y condiciones antes de
              comprar.
            </p>
          </div>
          <Link
            href="/contacto"
            className="chamfer-sm flex h-12 items-center gap-2 border border-acid/50 px-6 font-semibold uppercase tracking-[0.14em] text-acid transition hover:bg-acid hover:text-bone"
          >
            Hablar con el equipo
            <Icon name="arrowRight" size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
