"use client";

import Link from "next/link";
import { AbstractArt } from "@/components/brand/AbstractArt";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { useCart } from "./CartProvider";
import { formatMoney } from "@/lib/money";
import type { ComboView } from "@/lib/types";

export function ComboCard({ combo, featured = false }: { combo: ComboView; featured?: boolean }) {
  const { applyCombo } = useCart();

  const handleAdd = () => {
    applyCombo(
      {
        slug: combo.slug,
        name: combo.name,
        discountPercent: combo.discountPercent,
        productSlugs: combo.products.map((product) => product.slug),
      },
      combo.products.map((product) => ({
        slug: product.slug,
        name: product.name,
        price: product.price,
        modality: product.modality,
        duration: product.duration,
        accent: product.accent,
        art: product.art,
        priceVerified: product.priceVerified,
        categoryName: product.category.name,
      })),
    );
  };

  return (
    <article
      className={`group relative flex flex-col overflow-hidden border border-line bg-[#0C0A12] transition-all duration-500 hover:-translate-y-1 ${
        featured ? "lg:col-span-1" : ""
      }`}
      style={{ ["--accent" as string]: combo.accent }}
    >
      <div className="relative h-40 overflow-hidden border-b border-line">
        <AbstractArt motif={combo.art} accent={combo.accent} dense />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A12] via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="chamfer-sm bg-acid px-2 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-void">
            -{combo.discountPercent}%
          </span>
          <span className="bg-void/60 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/70 backdrop-blur-sm">
            Ahorro real
          </span>
        </div>
        <h3 className="display absolute bottom-3 left-4 text-3xl text-bone">{combo.name}</h3>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/40">
          {combo.tagline}
        </p>

        <ul className="mt-4 space-y-2">
          {combo.products.map((product) => (
            <li key={product.slug} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-sm text-bone/75">
                <span
                  className="h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: product.accent }}
                />
                {product.name}
              </span>
              <span className="font-mono text-[0.65rem] text-bone/35">
                {formatMoney(product.price)}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-4 border-t border-line pt-4 text-[0.72rem] leading-relaxed text-bone/40">
          {combo.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/35">
                Precio combo
              </p>
              <Price cents={combo.total} size="md" verified={false} />
            </div>
            <div className="text-right">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/35 line-through">
                {formatMoney(combo.subtotal)}
              </p>
              <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.1em] text-acid">
                Ahorras {formatMoney(combo.savings)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={handleAdd}
              disabled={!combo.available}
              className="chamfer-sm flex h-11 flex-1 items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.14em] text-void transition hover:bg-[#c8ff2e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name="plus" size={15} />
              Agregar combo
            </button>
            <Link
              href={`/combos#${combo.slug}`}
              className="chamfer-sm flex h-11 w-11 items-center justify-center border border-line text-bone/60 transition hover:border-electric/60 hover:text-electric"
              aria-label={`Ver condiciones de ${combo.name}`}
            >
              <Icon name="info" size={16} />
            </Link>
          </div>
          <p className="mt-2 text-center font-mono text-[0.52rem] uppercase tracking-[0.12em] text-bone/25">
            {combo.available ? "Sujeto a disponibilidad de cada servicio" : "Temporalmente no disponible"}
          </p>
        </div>
      </div>
    </article>
  );
}
