import Link from "next/link";
import type { Metadata } from "next";
import { CategoryArt } from "@/components/brand/CategoryArt";
import { Mascot } from "@/components/brand/Mascot";
import { Hero } from "@/components/home/Hero";
import { ProductCard } from "@/components/shop/ProductCard";
import { ComboCard } from "@/components/shop/ComboCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCategories, getProducts } from "@/lib/services/catalog";
import { getCombos } from "@/lib/services/combos";
import { SLOGAN, STORE_NAME } from "@/lib/constants";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `${STORE_NAME} — ${SLOGAN}`,
  description:
    "Streaming, música, anime y herramientas digitales con precios claros y atención personalizada. Explora el catálogo de NØVIX DIGITAL STORE.",
  alternates: { canonical: "/" },
};

const TRUST = [
  {
    icon: "headset" as const,
    title: "Atención personalizada",
    text: "Cada pedido lo revisa una persona del equipo NØVIX antes de confirmar la activación.",
  },
  {
    icon: "eye" as const,
    title: "Información transparente",
    text: "Modalidad, duración y condiciones visibles en cada ficha, antes de comprar.",
  },
  {
    icon: "shield" as const,
    title: "Condiciones claras",
    text: "Sin cargos ocultos. Si un servicio no está disponible, se avisa antes de cobrar.",
  },
  {
    icon: "card" as const,
    title: "Medios de pago disponibles",
    text: "Transferencia SPEI, depósito en OXXO o coordinación directa por WhatsApp.",
  },
  {
    icon: "refresh" as const,
    title: "Soporte posterior",
    text: "Seguimiento del pedido por WhatsApp hasta que el servicio quede activo.",
  },
  {
    icon: "lock" as const,
    title: "Datos protegidos",
    text: "No solicitamos ni almacenamos contraseñas de tus plataformas.",
  },
];

const STEPS = [
  { title: "Elige tu servicio", text: "Filtra por categoría y revisa modalidad, duración y condiciones." },
  { title: "Arma tu carrito", text: "Agrega servicios sueltos o un combo con ahorro calculado." },
  { title: "Confirma el pedido", text: "Sin registro obligatorio. Recibes un folio y las instrucciones de pago." },
  { title: "Seguimiento directo", text: "El equipo valida el pago, activa y te acompaña por WhatsApp." },
];

const ART_VARIANTS = ["e", "g", "h"] as const;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ art?: string }>;
}) {
  const { art } = await searchParams;
  const variant = ART_VARIANTS.find((item) => item === art);
  const [categories, featured, combos] = await Promise.all([
    getCategories(),
    getProducts({ featured: true, limit: 6 }),
    getCombos(),
  ]);

  return (
    <>
      <Hero
        stats={{ products: categories.reduce((sum, c) => sum + (c.productCount ?? 0), 0), categories: categories.length, combos: combos.length }}
      />

      <div className="border-b border-line bg-acid text-void">
        <Marquee
          items={["STREAMING", "MÚSICA", "ANIME", "DIGITAL", "COMBOS", "SIN LÍMITES"]}
          className="font-display text-xl uppercase tracking-wide md:text-2xl"
          separator="◆"
          accent
        />
      </div>

      <section id="categorias" className="container-nx scroll-mt-24 py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Categorías"
            title={
              <>
                Elige tu <span className="text-neon">terreno</span>.
              </>
            }
            description="Cuatro universos, una misma forma de trabajar: información completa y disponibilidad confirmada antes de pagar."
            action={
              <ButtonLink href="/catalogo" variant="secondary" icon="arrowRight">
                Ver todo el catálogo
              </ButtonLink>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.07}>
              <Link
                href={`/${category.slug}`}
                className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden border border-line bg-[#0B0910] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
              >
                <div className={`absolute inset-x-4 top-12 h-[50%] overflow-hidden transition-transform duration-700 group-hover:scale-105 ${variant === "g" ? "opacity-100" : "opacity-70"}`}>
                  <CategoryArt slug={category.slug} accent={category.accent} variant={variant} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/40 to-transparent" />
                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-bone/45">
                    0{index + 1}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center border border-bone/20 text-bone/60 transition group-hover:border-acid group-hover:text-acid">
                    <Icon name="arrowUpRight" size={14} />
                  </span>
                </div>
                <div className="relative z-10">
                  <h3 className="display text-3xl text-bone">{category.name}</h3>
                  <p className="mt-2 max-w-[16rem] text-[0.78rem] leading-relaxed text-bone/55">
                    {category.tagline}
                  </p>
                  <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35">
                    {String(category.productCount ?? 0).padStart(2, "0")} servicios
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-[#0A0810]">
        <div className="container-nx py-16 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Selección NØVIX"
              title={
                <>
                  Productos <span className="text-electric">destacados</span>.
                </>
              }
              description="Las fichas con la información completa: modalidad, duración, condiciones y disponibilidad real."
              action={
                <ButtonLink href="/catalogo" variant="secondary" icon="grid">
                  Catálogo completo
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.05} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 font-mono text-[0.6rem] leading-relaxed tracking-[0.04em] text-bone/30">
            <Icon name="info" size={13} className="mt-0.5 shrink-0" />
            Los precios marcados como REF. son referencias publicadas por el catálogo y se confirman
            por WhatsApp antes de cualquier pago. No se cobra nada automáticamente en el sitio.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(160,32,240,0.22),transparent_70%)]" />
        <div className="container-nx relative">
          <Reveal>
            <SectionHeading
              eyebrow="Combos y promociones"
              title={
                <>
                  Más servicios.
                  <br />
                  <span className="text-acid">Menos gasto.</span>
                </>
              }
              description="El ahorro se calcula sobre los precios publicados del catálogo. Si un servicio del combo no está disponible, se avisa antes de cobrar."
              action={
                <ButtonLink href="/combos" variant="secondary" icon="arrowRight">
                  Ver condiciones
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {combos.map((combo, index) => (
              <Reveal key={combo.slug} delay={index * 0.06} className="h-full">
                <ComboCard combo={combo} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#0A0810]">
        <div className="container-nx py-16 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Por qué NØVIX"
              title={
                <>
                  Confianza que se
                  <br />
                  <span className="text-electric">puede verificar</span>.
                </>
              }
              description="No prometemos activaciones instantáneas ni soporte 24/7. Prometemos un proceso claro, con seguimiento humano y condiciones visibles."
            />
          </Reveal>

          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {TRUST.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="group h-full bg-[#0A0810] p-6 transition-colors hover:bg-[#100C18]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center border border-line text-acid transition group-hover:border-acid/50">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-bone/20">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-bone">{item.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-bone/50">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 border border-line bg-[#0C0A12] p-6 md:p-10">
              <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xs">
                  <Badge tone="neon">Cómo funciona</Badge>
                  <h3 className="display mt-4 text-3xl text-bone">
                    Cuatro pasos,
                    <br />
                    cero sorpresas.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone/50">
                    Puedes comprar sin crear una cuenta. Solo necesitamos tus datos de contacto para
                    dar seguimiento al pedido.
                  </p>
                </div>
                <ol className="grid flex-1 gap-6 sm:grid-cols-2">
                  {STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="font-mono text-sm text-acid">0{index + 1}</span>
                      <div>
                        <p className="text-sm font-semibold text-bone">{step.title}</p>
                        <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/45">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_100%_at_70%_50%,rgba(160,32,240,0.35),transparent_60%)]" />
        <div className="container-nx relative grid items-center gap-8 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div>
              <span className="eyebrow text-acid">Nivel superior</span>
              <h2 className="display mt-4 text-[clamp(2.4rem,6.4vw,5rem)] text-bone">
                Tu próximo nivel
                <br />
                de entretenimiento
                <br />
                <span className="text-acid">comienza aquí.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/55 md:text-base">
                Explora el catálogo completo, arma tu combo y confirma la disponibilidad con el
                equipo NØVIX. Sin registro obligatorio.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/catalogo" size="lg" icon="arrowRight">
                  Explorar NØVIX
                </ButtonLink>
                <ButtonLink href="/contacto" size="lg" variant="secondary" icon="headset">
                  Hablar con el equipo
                </ButtonLink>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mx-auto max-w-[380px]">
              <Mascot variant="campaign" className="w-full" label="Personaje NØVIX en campaña" />
              <div className="absolute -bottom-2 left-1/2 w-full -translate-x-1/2 border border-line bg-void/85 px-3 py-2 text-center backdrop-blur">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-bone/45">
                  Colección digital · NØVIX
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
