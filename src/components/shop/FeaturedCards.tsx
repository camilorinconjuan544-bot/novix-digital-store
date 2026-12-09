"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { AbstractArt } from "@/components/brand/AbstractArt";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { useCart } from "./CartProvider";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { discountPercent } from "@/lib/money";
import type { ProductView } from "@/lib/types";

export type FeaturedVariant = "a" | "b" | "c" | "d";

function cartItem(product: ProductView) {
  return {
    slug: product.slug,
    name: product.name,
    price: product.price,
    modality: product.modality,
    duration: product.duration,
    accent: product.accent,
    art: product.art,
    priceVerified: product.priceVerified,
    categoryName: product.category.name,
  };
}

function AvailabilityDot({ product }: { product: ProductView }) {
  return (
    <span
      className={clsx(
        "inline-block h-1.5 w-1.5 shrink-0",
        product.availability === "available" && "bg-acid",
        product.availability === "limited" && "bg-electric",
        product.availability === "on_request" && "bg-bone/50",
        product.availability === "sold_out" && "bg-red-500",
      )}
    />
  );
}

function AddButton({ product, wide = false }: { product: ProductView; wide?: boolean }) {
  const { add, lastAdded } = useCart();
  const added = lastAdded === product.slug;
  const soldOut = product.availability === "sold_out";

  return (
    <button
      onClick={() => add(cartItem(product))}
      disabled={soldOut}
      aria-label={`Agregar ${product.name} al carrito`}
      className={clsx(
        "flex h-9 items-center justify-center gap-1.5 border font-mono text-[0.55rem] uppercase tracking-[0.14em] transition",
        wide ? "px-3" : "w-9",
        added ? "border-acid bg-acid text-void" : "border-line text-bone/60 hover:border-acid/60 hover:text-acid",
        soldOut && "cursor-not-allowed opacity-30",
      )}
    >
      <Icon name={added ? "check" : "plus"} size={14} />
      {wide && <span>{added ? "Agregado" : "Agregar"}</span>}
    </button>
  );
}

function SeeButton({ product, label = "Ver" }: { product: ProductView; label?: string }) {
  return (
    <Link
      href={`/producto/${product.slug}`}
      className="chamfer-sm flex h-9 items-center gap-1.5 border border-bone/15 px-3 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/70 transition hover:border-electric/60 hover:text-electric"
    >
      {label}
      <Icon name="arrowUpRight" size={12} />
    </Link>
  );
}

export function FichaCard({ product }: { product: ProductView }) {
  const discount = discountPercent(product.price, product.comparePrice);
  const rows: [string, string][] = [
    ["Modalidad", product.modality],
    ["Duración", product.duration],
    ["Entrega", "Coordinada por WhatsApp"],
  ];

  return (
    <article className="group flex h-full flex-col border border-line bg-surface p-5 transition-colors duration-300 hover:border-bone/25">
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow text-bone/40">{product.category.name}</span>
        <span className="flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
          {product.badge && <span className="text-bone/40">{product.badge}</span>}
          {discount !== null && <span className="text-neon">-{discount}%</span>}
        </span>
      </div>

      <h3 className="display mt-3 text-2xl leading-none text-bone">
        <Link href={`/producto/${product.slug}`} className="transition-colors hover:text-white">
          {product.name}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-[0.8rem] leading-relaxed text-bone/45">{product.tagline}</p>

      <dl className="mt-4 border-t border-line">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line/70 py-2">
            <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/30">{label}</dt>
            <dd className="text-right text-[0.75rem] text-bone/70">{value}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 py-2">
          <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/30">Disponibilidad</dt>
          <dd className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-bone/70">
            <AvailabilityDot product={product} />
            {AVAILABILITY_LABEL[product.availability]}
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" />
        <div className="flex items-center gap-2">
          <AddButton product={product} />
          <SeeButton product={product} />
        </div>
      </div>
    </article>
  );
}

function Barcode({ seed }: { seed: string }) {
  const bars = Array.from({ length: 26 }, (_, i) => ((seed.charCodeAt(i % seed.length) * (i + 3)) % 4) + 1);

  return (
    <div className="flex h-7 items-end gap-[2px]" aria-hidden="true">
      {bars.map((width, i) => (
        <span key={i} className="bg-bone/25" style={{ width, height: i % 5 === 0 ? "100%" : "78%" }} />
      ))}
    </div>
  );
}

export function TicketCard({ product }: { product: ProductView }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition-transform duration-500 hover:-translate-y-1">
      <div className="relative p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-bone/40">{product.category.name}</span>
          {product.badge && <Badge tone="acid">{product.badge}</Badge>}
        </div>
        <h3 className="display mt-3 text-[1.7rem] leading-none text-bone">
          <Link href={`/producto/${product.slug}`} className="transition-colors hover:text-white">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.78rem] leading-relaxed text-bone/45">{product.tagline}</p>
      </div>

      <div className="relative h-4">
        <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-void" />
        <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-void" />
        <span className="absolute inset-x-5 top-1/2 border-t border-dashed border-line" />
      </div>

      <div className="flex flex-1 flex-col p-5 pt-2">
        <div className="flex items-center justify-between font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35">
          <span>{product.modality}</span>
          <span>{product.duration}</span>
        </div>
        <div className="mt-2 flex items-center gap-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/55">
          <AvailabilityDot product={product} />
          {AVAILABILITY_LABEL[product.availability]}
        </div>

        <div className="mt-auto pt-5">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="md" />
          <div className="mt-3 flex items-end justify-between gap-3 border-t border-line pt-3">
            <Barcode seed={product.slug} />
            <div className="flex items-center gap-2">
              <AddButton product={product} />
              <SeeButton product={product} />
            </div>
          </div>
          <p className="mt-3 font-mono text-[0.5rem] uppercase tracking-[0.3em] text-bone/20">
            NØVIX · Admit one
          </p>
        </div>
      </div>
    </article>
  );
}

export function EscaparateCard({ product }: { product: ProductView }) {
  const discount = discountPercent(product.price, product.comparePrice);

  return (
    <article className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden border border-line">
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.06]">
        <AbstractArt motif={product.art} accent={product.accent} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/55 to-transparent" />

      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {product.badge && <Badge tone="acid">{product.badge}</Badge>}
          {discount !== null && <Badge tone="neon">-{discount}%</Badge>}
        </div>
        <span className="flex items-center gap-1.5 bg-void/70 px-2 py-1 backdrop-blur-sm">
          <AvailabilityDot product={product} />
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-bone/70">
            {AVAILABILITY_LABEL[product.availability]}
          </span>
        </span>
      </div>

      <div className="relative z-10 p-5">
        <span className="eyebrow text-bone/50">{product.category.name}</span>
        <h3 className="display mt-1 text-[2rem] leading-[0.95] text-bone">
          <Link href={`/producto/${product.slug}`} className="transition-colors hover:text-white">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/45">
          {product.modality} · {product.duration}
        </p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="md" />
          <div className="flex items-center gap-2">
            <AddButton product={product} />
            <SeeButton product={product} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ComparadorHeader() {
  return (
    <div className="hidden grid-cols-[3.5rem_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)_auto] items-center gap-4 border-b border-line bg-white/[0.02] px-3 py-2 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/30 md:grid">
      <span />
      <span>Producto</span>
      <span>Modalidad</span>
      <span>Duración</span>
      <span>Disponibilidad</span>
      <span className="text-right">Precio</span>
    </div>
  );
}

export function ComparadorRow({ product }: { product: ProductView }) {
  return (
    <div className="group grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-line px-3 py-3 transition-colors last:border-b-0 hover:bg-white/[0.03] md:grid-cols-[3.5rem_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)_auto]">
      <div className="relative h-14 w-14 overflow-hidden border border-line">
        <AbstractArt motif={product.art} accent={product.accent} />
      </div>

      <div className="min-w-0">
        <Link
          href={`/producto/${product.slug}`}
          className="display block truncate text-lg leading-tight text-bone transition-colors group-hover:text-white"
        >
          {product.name}
        </Link>
        <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35">
          {product.category.name}
        </span>
      </div>

      <span className="hidden font-mono text-[0.58rem] uppercase tracking-[0.1em] text-bone/50 md:block">
        {product.modality}
      </span>
      <span className="hidden font-mono text-[0.58rem] uppercase tracking-[0.1em] text-bone/50 md:block">
        {product.duration}
      </span>
      <span className="hidden items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/60 md:flex">
        <AvailabilityDot product={product} />
        {AVAILABILITY_LABEL[product.availability]}
      </span>

      <div className="flex items-center justify-end gap-3">
        <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" />
        <AddButton product={product} />
      </div>
    </div>
  );
}
