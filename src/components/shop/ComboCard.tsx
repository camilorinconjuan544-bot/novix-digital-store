"use client";

import Link from "next/link";
import { ComboArt } from "./ComboArt";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "./CartProvider";
import type { ComboView } from "@/lib/types";

export function ComboCard({ combo }: { combo: ComboView }) {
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
      className="group flex min-h-0 flex-1 flex-col border border-line bg-[#0C0A12] p-3 transition-colors duration-500 hover:border-acid/40"
      style={{ ["--accent" as string]: combo.accent }}
    >
      <h3 className="sr-only">{combo.name}</h3>
      <div className="relative aspect-[9/10] overflow-hidden">
        <ComboArt combo={combo} style="recibo" />
      </div>

      <div className="mt-3 flex gap-2">
        <button
          onClick={handleAdd}
          disabled={!combo.available}
          className="chamfer-sm flex h-11 flex-1 items-center justify-center gap-2 bg-acid font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] text-void transition hover:bg-[#c8ff2e] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="plus" size={14} />
          {combo.available ? "Agregar combo" : "No disponible"}
        </button>
        <Link
          href={`/combos#${combo.slug}`}
          className="chamfer-sm flex h-11 items-center gap-1.5 border border-line px-3 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/60 transition hover:border-electric/60 hover:text-electric"
          aria-label={`Ver condiciones de ${combo.name}`}
        >
          Condiciones
          <Icon name="info" size={12} />
        </Link>
      </div>

      <p className="mt-2 text-center font-mono text-[0.5rem] uppercase tracking-[0.12em] text-bone/25">
        {combo.available ? "Precio final confirmado por WhatsApp" : "Temporalmente no disponible"}
      </p>
    </article>
  );
}
