"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { BrandArt } from "@/components/brand/BrandArt";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { useCart } from "./CartProvider";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { discountPercent } from "@/lib/money";
import type { ProductView } from "@/lib/types";

export function ProductCard({ product }: { product: ProductView }) {
  const { add, lastAdded } = useCart();
  const discount = discountPercent(product.price, product.comparePrice);

  return (
    <article
      className="group surface chamfer relative flex h-full flex-col transition-all duration-500 hover:-translate-y-1 hover:border-electric/40"
      style={{ ["--accent" as string]: product.accent }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(120% 80% at 50% 0%, ${product.accent}22 0%, transparent 60%)`,
        }}
      />
      <Link
        href={`/producto/${product.slug}`}
        className="relative z-10 block aspect-[4/3] overflow-hidden border-b border-line"
        aria-label={`Ver ${product.name}`}
      >
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          <BrandArt slug={product.slug} name={product.name} accent={product.accent} categorySlug={product.category.slug} style="caratula" />
        </div>
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.badge && <Badge tone="acid">{product.badge}</Badge>}
          {discount !== null && <Badge tone="neon">-{discount}%</Badge>}
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1.5 bg-void/70 px-2 py-1 backdrop-blur-sm">
          <span
            className={clsx(
              "h-1.5 w-1.5",
              product.availability === "available" && "bg-acid",
              product.availability === "limited" && "bg-electric",
              product.availability === "on_request" && "bg-bone/50",
              product.availability === "sold_out" && "bg-red-500",
            )}
          />
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/70">
            {AVAILABILITY_LABEL[product.availability]}
          </span>
        </div>
      </Link>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-bone/40">{product.category.name}</span>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/25">
            {product.duration}
          </span>
        </div>
        <h3 className="mt-2">
          <Link
            href={`/producto/${product.slug}`}
            className="display text-2xl leading-none text-bone transition-colors group-hover:text-electric md:text-[1.7rem]"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.82rem] leading-relaxed text-bone/50">
          {product.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="border border-line px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/45">
            {product.modality}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="md" />
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                add({
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  modality: product.modality,
                  duration: product.duration,
                  accent: product.accent,
                  art: product.art,
                  priceVerified: product.priceVerified,
                  categoryName: product.category.name,
                })
              }
              disabled={product.availability === "sold_out"}
              className={clsx(
                "flex h-10 w-10 items-center justify-center border transition",
                lastAdded === product.slug
                  ? "border-acid bg-acid text-bone"
                  : "border-line text-bone/60 hover:border-acid/60 hover:text-acid",
                product.availability === "sold_out" && "cursor-not-allowed opacity-30",
              )}
              aria-label={`Agregar ${product.name} al carrito`}
            >
              <Icon name={lastAdded === product.slug ? "check" : "plus"} size={16} />
            </button>
            <Link
              href={`/producto/${product.slug}`}
              className="chamfer-sm flex h-10 items-center gap-1.5 border border-bone/15 px-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone/75 transition hover:border-electric/60 hover:text-electric"
            >
              Ver
              <Icon name="arrowUpRight" size={13} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
