"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CrownMascot } from "@/components/brand/CrownMascot";
import { CompactProductCard } from "@/components/shop/CompactProductCard";
import { Icon } from "@/components/ui/Icon";
import type { ProductView } from "@/lib/types";

const TICKER = ["Streaming", "Música", "Anime", "Digital", "Combos", "Stock real"];

export function CompactCatalogSection({ products }: { products: ProductView[] }) {
  const [filter, setFilter] = useState("all");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((product) => map.set(product.category.slug, product.category.name));
    return Array.from(map.entries());
  }, [products]);

  const visible = useMemo(
    () => (filter === "all" ? products : products.filter((product) => product.category.slug === filter)),
    [filter, products],
  );

  return (
    <section id="planes" className="scroll-mt-28 border-b border-void/10 bg-bone text-void">
      <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="border-b border-void/10 pb-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#4c1d95]">Catálogo / planes</p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none text-void">
                Elige tu señal.
              </h2>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-3">
                <motion.span
                  key={visible.length}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-void/45"
                >
                  {String(visible.length).padStart(2, "0")} planes
                </motion.span>
                <Link
                  href="/catalogo"
                  className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#4c1d95] hover:text-void"
                >
                  Ver catálogo completo →
                </Link>
              </div>
              <div className="flex flex-wrap justify-end gap-1.5">
                <motion.button
                  type="button"
                  layout
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setFilter("all")}
                  className={`border px-2.5 py-1.5 font-mono text-[0.44rem] uppercase tracking-[0.14em] transition-colors ${
                    filter === "all"
                      ? "border-acid bg-acid text-bone"
                      : "border-void/15 text-void/50 hover:border-void/40 hover:text-void"
                  }`}
                  aria-pressed={filter === "all"}
                >
                  Todos
                </motion.button>
                {categories.map(([slug, name]) => (
                  <motion.button
                    key={slug}
                    type="button"
                    layout
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setFilter(slug)}
                    className={`border px-2.5 py-1.5 font-mono text-[0.44rem] uppercase tracking-[0.14em] transition-colors ${
                      filter === slug
                        ? "border-acid bg-acid text-bone"
                        : "border-void/15 text-void/50 hover:border-void/40 hover:text-void"
                    }`}
                    aria-pressed={filter === slug}
                  >
                    {name}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 overflow-hidden border-y border-void/10 py-2">
            <span className="pulse-dot h-1.5 w-1.5 shrink-0 bg-acid" />
            <span className="shrink-0 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-void/55">
              Catálogo activo
            </span>
            <div className="mask-fade-r relative flex-1 overflow-hidden">
              <div className="marquee-track flex w-max items-center gap-6 font-mono text-[0.4rem] uppercase tracking-[0.18em] text-void/30">
                {[...TICKER, ...TICKER].map((item, index) => (
                  <span key={`${item}-${index}`} className="flex items-center gap-6">
                    {item}
                    <span className="h-1 w-1 bg-acid/50" />
                  </span>
                ))}
              </div>
            </div>
            <span className="shrink-0 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-[#4c1d95]">
              {String(visible.length).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <motion.div layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((product, index) => (
              <CompactProductCard key={product.slug} product={product} index={index} dark />
            ))}
            {filter === "all" && products.length % 4 !== 0 && (
              <motion.div
                key="catalog-cta"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="hidden min-h-[220px] flex-col justify-between border border-acid/35 bg-[#101014] p-4 text-bone shadow-[0_0_50px_-24px_rgba(139,92,246,0.5)] xl:flex"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.42rem] uppercase tracking-[0.18em] text-acid">
                    NØVIX / {String(products.length).padStart(2, "0")}
                  </span>
                  <Icon name="arrowUpRight" size={15} className="text-acid" />
                </div>
                <div>
                  <p className="font-display text-3xl uppercase leading-[0.9]">
                    Ver todo
                    <br />
                    <span className="italic text-acid">el catálogo.</span>
                  </p>
                  <Link
                    href="/catalogo"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-bone/55 transition hover:text-acid"
                  >
                    Abrir catálogo
                    <Icon name="arrowRight" size={12} />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <div className="mt-8 flex flex-col items-center gap-4 border border-void/15 bg-void/5 px-6 py-12 text-center">
            <CrownMascot className="h-28 w-auto opacity-90" label="NØVA, mascota de NØVIX" />
            <p className="font-display text-xl uppercase text-void">Sin planes en esta categoría</p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="border border-acid/50 px-4 py-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#4c1d95] transition hover:bg-acid hover:text-bone"
            >
              Ver todos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
