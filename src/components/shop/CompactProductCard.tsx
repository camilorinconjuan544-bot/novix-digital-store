"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { BrandArt } from "@/components/brand/BrandArt";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { useCart } from "./CartProvider";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { discountPercent } from "@/lib/money";
import type { ProductView } from "@/lib/types";

function availabilityDot(product: ProductView) {
  if (product.availability === "available") return "bg-acid";
  if (product.availability === "limited") return "bg-electric";
  if (product.availability === "on_request") return "bg-bone/50";
  return "bg-red-500";
}

export function CompactProductCard({ product, index, dark = false }: { product: ProductView; index: number; dark?: boolean }) {
  const { add, lastAdded } = useCart();
  const reduce = useReducedMotion();
  const discount = discountPercent(product.price, product.comparePrice);
  const added = lastAdded === product.slug;
  const soldOut = product.availability === "sold_out";

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ delay: reduce ? 0 : index * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        reduce
          ? undefined
          : {
              y: -6,
              borderColor: product.accent,
              boxShadow: `0 26px 60px -28px ${product.accent}`,
            }
      }
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden border",
        dark ? "border-void/12 bg-[#111114]" : "border-line bg-surface-2",
      )}
      style={{ ["--accent" as string]: product.accent }}
    >
      <span
        className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ background: product.accent }}
      />

      <div className="relative aspect-[4/3] overflow-hidden">
        <Link
          href={`/producto/${product.slug}`}
          className="block h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
          aria-label={`Ver ${product.name}`}
        >
          <BrandArt
            slug={product.slug}
            name={product.name}
            accent={product.accent}
            categorySlug={product.category.slug}
            style="caratula"
          />
        </Link>

        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(120% 80% at 50% 0%, ${product.accent}33, transparent 62%)` }}
        />
        <span className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 rotate-12 bg-white/25 blur-md transition-transform duration-700 group-hover:translate-x-[420%]" />

        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          {product.badge && (
            <Badge tone="acid" className="transition-transform duration-300 group-hover:-translate-y-0.5">
              {product.badge}
            </Badge>
          )}
          {discount !== null && (
            <Badge tone="neon" className="transition-transform duration-300 group-hover:-translate-y-0.5">
              -{discount}%
            </Badge>
          )}
        </div>

        <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 bg-void/75 px-2 py-1 backdrop-blur-sm">
          <span className={`pulse-dot h-1.5 w-1.5 ${availabilityDot(product)}`} />
          <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-bone/70">
            {AVAILABILITY_LABEL[product.availability]}
          </span>
        </div>

        <Link
          href={`/producto/${product.slug}`}
          className="absolute inset-x-0 bottom-0 z-10 translate-y-full bg-bone/90 py-2 text-center font-mono text-[0.48rem] uppercase tracking-[0.18em] text-white transition-transform duration-300 group-hover:translate-y-0"
        >
          Ver ficha →
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between gap-2">
          <span className={clsx("font-mono text-[0.4rem] uppercase tracking-[0.12em]", dark ? "text-void/40" : "text-bone/40")}>
            {product.category.name}
          </span>
          <span className={clsx("font-mono text-[0.4rem] uppercase tracking-[0.12em]", dark ? "text-void/25" : "text-bone/25")}>
            {String(index + 1).padStart(2, "0")} · {product.duration}
          </span>
        </div>

        <h3 className="mt-1.5">
          <Link
            href={`/producto/${product.slug}`}
            className={clsx(
              "font-display text-xl uppercase leading-none transition-colors duration-300",
              dark ? "text-void group-hover:text-acid" : "text-bone group-hover:text-electric",
            )}
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" dark={dark} />
          <button
            type="button"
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
            disabled={soldOut}
            className={`flex h-8 w-8 items-center justify-center border transition-all duration-300 ${
              added
                ? "border-acid bg-acid text-bone"
                : dark
                  ? "border-void/20 text-void/55 group-hover:border-acid group-hover:bg-acid group-hover:text-bone"
                  : "border-line text-bone/55 group-hover:border-bone group-hover:bg-bone group-hover:text-white"
            } ${soldOut ? "cursor-not-allowed opacity-30" : ""}`}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <Icon
              name={added ? "check" : "plus"}
              size={14}
              className="transition-transform duration-300 group-hover:rotate-90"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
