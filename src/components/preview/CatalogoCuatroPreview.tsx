import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { discountPercent, formatMoneyShort } from "@/lib/money";
import type { ProductView } from "@/lib/types";

const PRODUCTS = FALLBACK_PRODUCTS.slice(0, 6);

function availabilityDot(product: ProductView) {
  if (product.availability === "available") return "bg-acid";
  if (product.availability === "limited") return "bg-electric";
  if (product.availability === "on_request") return "bg-bone/50";
  return "bg-red-500";
}

function CoverArt({
  product,
  className = "",
  overlay = false,
}: {
  product: ProductView;
  className?: string;
  overlay?: boolean;
}) {
  const discount = discountPercent(product.price, product.comparePrice);

  return (
    <div className={`relative overflow-hidden bg-void ${className}`}>
      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
        <BrandArt
          slug={product.slug}
          name={product.name}
          accent={product.accent}
          categorySlug={product.category.slug}
          style="caratula"
        />
      </div>
      {overlay && <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />}
      <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
        {product.badge && <Badge tone="acid">{product.badge}</Badge>}
        {discount !== null && <Badge tone="neon">-{discount}%</Badge>}
      </div>
      <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 bg-void/75 px-2 py-1 backdrop-blur-sm">
        <span className={`h-1.5 w-1.5 ${availabilityDot(product)}`} />
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-bone/70">
          {AVAILABILITY_LABEL[product.availability]}
        </span>
      </div>
    </div>
  );
}

function CoverPrice({ product }: { product: ProductView }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="font-mono text-[0.62rem] text-white/45">$</span>
      <span className="font-mono text-2xl font-bold tracking-tight text-acid">
        {formatMoneyShort(product.price)}
      </span>
      <span className="font-mono text-[0.52rem] uppercase tracking-widest text-white/40">COP</span>
      {product.comparePrice && (
        <span className="font-mono text-[0.58rem] text-white/35 line-through">
          ${formatMoneyShort(product.comparePrice)}
        </span>
      )}
    </div>
  );
}

function AddButton({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`flex items-center justify-center border border-line text-bone/60 ${
        compact ? "h-8 w-8" : "h-10 w-10"
      }`}
    >
      <Icon name="plus" size={compact ? 14 : 16} />
    </span>
  );
}

function ViewButton({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-10 items-center gap-1.5 border border-bone/15 px-3 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-bone/75 ${className}`}
    >
      Ver
      <Icon name="arrowUpRight" size={12} />
    </span>
  );
}

function PortadaCard({ product }: { product: ProductView }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-surface-2 transition-all duration-500 hover:-translate-y-1 hover:border-electric/40">
      <div className="relative aspect-[4/3]">
        <CoverArt product={product} className="h-full" overlay />
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/60">
            {product.category.name} · {product.duration}
          </p>
          <h3 className="mt-1 font-display text-3xl uppercase leading-none">{product.name}</h3>
          <div className="mt-2">
            <CoverPrice product={product} />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{product.tagline}</p>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <span className="flex h-10 flex-1 items-center justify-center gap-2 bg-bone font-mono text-[0.54rem] uppercase tracking-[0.14em] text-white">
            <Icon name="plus" size={14} />
            Agregar
          </span>
          <ViewButton />
        </div>
      </div>
    </article>
  );
}

function ListaCard({ product }: { product: ProductView }) {
  return (
    <article className="group grid overflow-hidden border border-line bg-surface-2 transition-all duration-500 hover:border-electric/40 sm:grid-cols-[42%_1fr]">
      <CoverArt product={product} className="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[210px]" />
      <div className="flex flex-col p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-bone/40">{product.category.name}</span>
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-bone/25">{product.duration}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl uppercase leading-none text-bone">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{product.tagline}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" />
          <div className="flex items-center gap-2">
            <AddButton />
            <ViewButton />
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactaCard({ product }: { product: ProductView }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-surface-2 transition-all duration-500 hover:-translate-y-1 hover:border-electric/40">
      <CoverArt product={product} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-bone/40">
            {product.category.name}
          </span>
          <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-bone/25">
            {product.duration}
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-xl uppercase leading-none text-bone">{product.name}</h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" />
          <AddButton compact />
        </div>
      </div>
    </article>
  );
}

function EditorialCard({ product }: { product: ProductView }) {
  return (
    <article className="group flex h-full flex-col">
      <CoverArt product={product} className="aspect-[4/5] border border-line" />
      <div className="mt-3 flex flex-1 flex-col border-b border-line pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-bone/40">
              {product.category.name} · {product.duration}
            </p>
            <h3 className="mt-1 font-display text-2xl uppercase leading-none text-bone">{product.name}</h3>
          </div>
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" />
        </div>
        <p className="mt-1 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{product.tagline}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-bone/55 transition group-hover:text-electric">
          Ver ficha →
        </span>
        <span className="flex h-8 w-8 items-center justify-center border border-line text-bone/55 transition hover:border-electric/60 hover:text-electric">
          <Icon name="plus" size={14} />
        </span>
      </div>
    </article>
  );
}

function SectionHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div>
        <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Catálogo / planes</p>
        <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
          Elige tu señal.
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
          {PRODUCTS.length.toString().padStart(2, "0")} planes
        </span>
        <span className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-electric">
          Ver catálogo completo →
        </span>
      </div>
    </div>
  );
}

const VARIANTS = [
  {
    id: "portada",
    number: "01",
    name: "Portada",
    note: "El precio y el nombre viven sobre la carátula. La tarjeta se lee como un póster y el CTA queda abajo.",
    grid: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
    Card: PortadaCard,
  },
  {
    id: "lista",
    number: "02",
    name: "Lista",
    note: "Tarjetas horizontales a dos columnas. Más espacio para el nombre, el precio y los botones en la misma línea.",
    grid: "mt-8 grid gap-4 lg:grid-cols-2",
    Card: ListaCard,
  },
  {
    id: "compacta",
    number: "03",
    name: "Compacta",
    note: "Cuatro columnas y menos metadata. Se ven más planes de una sola vez sin perder precio ni acción.",
    grid: "mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    Card: CompactaCard,
  },
  {
    id: "editorial",
    number: "04",
    name: "Editorial",
    note: "Sin caja: carátula, título y precio separados por líneas finas. El catálogo se siente como una revista.",
    grid: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
    Card: EditorialCard,
  },
];

export function CatalogoCuatroPreview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Catálogo</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Cuatro
              <br />
              <span className="italic text-[#F472B6]">señales.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro mejoras para la sección de catálogo: misma información, distinta jerarquía para ver, comparar y
            agregar planes.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={variant.id} className="scroll-mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#F472B6]">{variant.number}</span>
                  <h2 className="font-display text-xl uppercase leading-none">{variant.name}</h2>
                </div>
                <p className="max-w-xl text-[0.72rem] leading-relaxed text-white/40">{variant.note}</p>
              </div>

              <div className="border border-white/15 bg-surface p-4 text-bone shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:p-6 lg:p-8">
                <SectionHeader />
                <div className={variant.grid}>
                  {PRODUCTS.map((product) => (
                    <variant.Card key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <Link href="/preview/acciones-isla" className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]">
            ← Ver acciones Isla
          </Link>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y la aplico al catálogo real.
          </p>
        </div>
      </div>
    </main>
  );
}
