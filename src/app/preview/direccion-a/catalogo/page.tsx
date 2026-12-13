import type { Metadata } from "next";
import Link from "next/link";
import { PreviewShell } from "@/components/preview-a/PreviewShell";
import { ProductCard } from "@/components/preview-a/ProductCard";
import { MOCK_PRODUCTS } from "@/components/preview-a/data";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Mockup A — Catálogo",
  robots: { index: false, follow: false },
};

const FILTERS = ["Todos", "Streaming", "Música", "Anime", "Digital"];

export default function CatalogMockPage() {
  return (
    <PreviewShell>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6F6B78]">
          <Link href="/preview/direccion-a/home" className="transition hover:text-[#B7FF00]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#A8A4B0]">Planes</span>
        </div>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] text-[#F2EFE8]">
              Planes
            </h1>
            <p className="mt-3 text-[0.9rem] text-[#9B97A3]">
              {MOCK_PRODUCTS.length} servicios activos · Precios en COP
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((label, index) => (
              <button
                key={label}
                type="button"
                className={`h-9 px-4 text-[0.8rem] font-semibold transition ${
                  index === 0
                    ? "bg-[#B7FF00] text-[#08080B]"
                    : "border border-[#26262C] text-[#A8A4B0] hover:border-[#3A3A42] hover:text-[#F2EFE8]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-y border-[#26262C] py-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex h-11 w-full max-w-md items-center gap-2 border border-[#26262C] bg-[#0C0C0F] px-3">
            <Icon name="search" size={16} className="text-[#6F6B78]" />
            <input
              placeholder="Buscar plataforma o categoría"
              className="h-full w-full bg-transparent text-[0.85rem] text-[#F2EFE8] outline-none placeholder:text-[#6F6B78]"
            />
          </label>
          <div className="flex items-center gap-3 text-[0.78rem] text-[#9B97A3]">
            <span>Ordenar por</span>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 border border-[#26262C] px-3 text-[0.78rem] text-[#F2EFE8]"
            >
              Destacados <Icon name="chevronDown" size={14} />
            </button>
          </div>
        </div>
        <p className="mt-4 text-[0.75rem] text-[#6F6B78]">
          Los precios son de referencia. Confirmamos el monto antes de pagar.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </main>
    </PreviewShell>
  );
}
