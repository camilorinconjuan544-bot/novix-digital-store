"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandArt } from "@/components/brand/BrandArt";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { discountPercent } from "@/lib/money";
import type { ProductView } from "@/lib/types";

const PRODUCTS = FALLBACK_PRODUCTS.slice(0, 6);
const CATEGORIES = ["Todos", ...Array.from(new Set(PRODUCTS.map((product) => product.category.name)))];
const TICKER = ["Streaming", "Música", "Anime", "Digital", "Combos", "Stock real"];

function availabilityDot(product: ProductView) {
  if (product.availability === "available") return "bg-acid";
  if (product.availability === "limited") return "bg-electric";
  if (product.availability === "on_request") return "bg-bone/50";
  return "bg-red-500";
}

function CompactCard({ product, index }: { product: ProductView; index: number }) {
  const reduce = useReducedMotion();
  const discount = discountPercent(product.price, product.comparePrice);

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
      className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface-2"
      style={{ ["--accent" as string]: product.accent }}
    >
      <span
        className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ background: product.accent }}
      />

      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110">
          <BrandArt
            slug={product.slug}
            name={product.name}
            accent={product.accent}
            categorySlug={product.category.slug}
            style="caratula"
          />
        </div>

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

        <span className="absolute inset-x-0 bottom-0 z-10 translate-y-full bg-bone/90 py-2 text-center font-mono text-[0.48rem] uppercase tracking-[0.18em] text-white transition-transform duration-300 group-hover:translate-y-0">
          Ver ficha →
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-bone/40">
            {product.category.name}
          </span>
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-bone/25">
            {String(index + 1).padStart(2, "0")} · {product.duration}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-xl uppercase leading-none text-bone transition-colors duration-300 group-hover:text-electric">
          {product.name}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <Price cents={product.price} compareAt={product.comparePrice} verified={product.priceVerified} size="sm" />
          <span className="flex h-8 w-8 items-center justify-center border border-line text-bone/55 transition-all duration-300 group-hover:border-bone group-hover:bg-bone group-hover:text-white">
            <Icon name="plus" size={14} className="transition-transform duration-300 group-hover:rotate-90" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function SectionHeader({
  filter,
  onFilter,
  count,
}: {
  filter: string;
  onFilter: (value: string) => void;
  count: number;
}) {
  return (
    <div className="border-b border-line pb-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Catálogo / planes</p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
            Elige tu señal.
          </h2>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-3">
            <motion.span
              key={count}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted"
            >
              {String(count).padStart(2, "0")} planes
            </motion.span>
            <span className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-electric">
              Ver catálogo completo →
            </span>
          </div>
          <div className="flex flex-wrap justify-end gap-1.5">
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  layout
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onFilter(category)}
                  className={`border px-2.5 py-1.5 font-mono text-[0.44rem] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "border-bone bg-bone text-white"
                      : "border-line text-bone/50 hover:border-bone/40 hover:text-bone"
                  }`}
                >
                  {category}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 overflow-hidden border-y border-line py-2">
        <span className="pulse-dot h-1.5 w-1.5 shrink-0 bg-acid" />
        <span className="shrink-0 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-bone/55">
          Catálogo activo
        </span>
        <div className="mask-fade-r relative flex-1 overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-6 font-mono text-[0.4rem] uppercase tracking-[0.18em] text-bone/30">
            {[...TICKER, ...TICKER].map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-6">
                {item}
                <span className="h-1 w-1 bg-acid/50" />
              </span>
            ))}
          </div>
        </div>
        <span className="shrink-0 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-electric">
          {String(count).padStart(2, "0")} / {String(PRODUCTS.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

export function CatalogoCompactaPreview() {
  const [filter, setFilter] = useState("Todos");
  const visible = useMemo(
    () => (filter === "Todos" ? PRODUCTS : PRODUCTS.filter((product) => product.category.name === filter)),
    [filter],
  );

  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Compacta 2.0</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Más
              <br />
              <span className="italic text-[#F472B6]">carácter.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            La misma rejilla compacta de cuatro columnas, ahora con filtros, entrada escalonada, brillo por marca,
            barrido en la carátula y botones que reaccionan.
          </p>
        </div>

        <div className="mt-8 border border-white/15 bg-surface p-4 text-bone shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:p-6 lg:p-8">
          <SectionHeader filter={filter} onFilter={setFilter} count={visible.length} />
          <motion.div layout className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((product, index) => (
                <CompactCard key={product.slug} product={product} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/30">
            Pasa el mouse por una tarjeta · filtra por categoría · observa el contador
          </p>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime si la aplico al catálogo real.
          </p>
        </div>
      </div>
    </main>
  );
}
