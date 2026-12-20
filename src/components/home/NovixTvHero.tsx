"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandArt } from "@/components/brand/BrandArt";
import { ShinobiFoxMark } from "@/components/brand/ShinobiFox";
import { useCart } from "@/components/shop/CartProvider";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { formatMoney } from "@/lib/money";
import type { ProductView } from "@/lib/types";

export function NovixTvHero({ products }: { products: ProductView[] }) {
  const current = products[0] ?? FALLBACK_PRODUCTS[0];
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function addCurrent() {
    add({
      slug: current.slug,
      name: current.name,
      price: current.price,
      modality: current.modality,
      duration: current.duration,
      accent: current.accent,
      art: current.art,
      priceVerified: current.priceVerified,
      categoryName: current.category.name,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  const soldOut = current.availability === "sold_out";

  return (
    <section className="relative overflow-hidden border-b border-line bg-[#050507] text-white">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#F472B6]/12 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#06B6D4]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-3 py-4 sm:px-5 sm:py-6">
        <div className="grid overflow-hidden border border-white/15 bg-[#08080c] shadow-[0_40px_120px_rgba(0,0,0,0.55)] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="flex flex-col justify-between gap-10 p-5 sm:p-7 lg:p-9">
            <div>
              <p className="font-mono text-[0.38rem] uppercase tracking-[0.2em] text-[#F472B6]">
                NØVIX TV · Editorial
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.2rem)] uppercase leading-[0.84] tracking-[-0.02em]">
                La señal,
                <br />
                <span className="italic text-[#F472B6]">sin ruido.</span>
              </h1>
              <p className="mt-4 max-w-md text-[0.8rem] leading-relaxed text-white/50">
                {current.tagline} Una pantalla limpia, precio claro y la marca en primer plano.
              </p>
              <div className="mt-6 flex flex-wrap items-baseline gap-4">
                <span className="font-display text-3xl leading-none">{formatMoney(current.price)}</span>
                <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/35">
                  {current.duration}
                </span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/producto/${current.slug}`}
                  className="inline-flex border border-white/20 px-4 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/75 transition hover:border-[#F472B6] hover:text-[#F472B6]"
                >
                  Ver ficha →
                </Link>
                <button
                  type="button"
                  onClick={addCurrent}
                  disabled={soldOut}
                  className="inline-flex border border-[#F472B6]/50 bg-[#F472B6]/10 px-4 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-[#FF9BC8] transition hover:bg-[#F472B6] hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {soldOut ? "Sin disponibilidad" : added ? "Añadido ✓" : "Añadir a mi señal"}
                </button>
              </div>
              <p className="mt-4 font-mono text-[0.32rem] uppercase tracking-[0.14em] text-white/25">
                Pago validado · Activación humana
              </p>
            </div>
          </div>

          <div className="group relative min-h-[320px] overflow-hidden border-t border-white/10 lg:min-h-[480px] lg:border-l lg:border-t-0">
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.035]">
              <BrandArt
                slug={current.slug}
                name={current.name}
                accent={current.accent}
                categorySlug={current.category.slug}
                style="neon"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(124,58,237,0.24),transparent_58%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_4px)]" />

            <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/50">
                  {current.category.name} · {current.duration}
                </span>
                <ShinobiFoxMark uid="tv-editorial-home" className="h-8 w-8 opacity-75" />
              </div>
              <div>
                <p className="font-mono text-[0.34rem] uppercase tracking-[0.18em] text-white/50">
                  Ahora en pantalla
                </p>
                <p className="mt-1 break-words font-display text-2xl uppercase leading-none">
                  {current.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
