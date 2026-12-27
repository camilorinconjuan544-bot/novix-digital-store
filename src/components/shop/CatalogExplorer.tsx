"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { clsx } from "clsx";
import { CompactProductCard } from "./CompactProductCard";
import { Icon } from "@/components/ui/Icon";
import { CrownMascot } from "@/components/brand/CrownMascot";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import type { CategoryView, ProductView } from "@/lib/types";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Destacados" },
  { value: "price-asc", label: "Precio: menor" },
  { value: "price-desc", label: "Precio: mayor" },
  { value: "name", label: "A–Z" },
];

export function CatalogExplorer({
  products,
  categories,
  lockedCategory,
  initialQuery,
}: {
  products: ProductView[];
  categories: CategoryView[];
  lockedCategory?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [category, setCategory] = useState<string>(lockedCategory ?? "all");
  const [availability, setAvailability] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.tagline.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      const matchesCategory = category === "all" || product.category.slug === category;
      const matchesAvailability = availability === "all" || product.availability === availability;
      return matchesQuery && matchesCategory && matchesAvailability;
    });

    switch (sort) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "name":
        return [...result].sort((a, b) => a.name.localeCompare(b.name, "es"));
      default:
        return result;
    }
  }, [products, deferredQuery, category, availability, sort]);

  const reset = () => {
    setQuery("");
    setCategory(lockedCategory ?? "all");
    setAvailability("all");
    setSort("featured");
  };

  return (
    <div>
      <div className="border-y border-line bg-surface">
        <div className="container-nx flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex w-full items-center lg:max-w-sm">
            <Icon name="search" size={16} className="absolute left-3 text-bone/35" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar servicio, plataforma o categoría"
              className="chamfer-sm h-11 w-full border border-line bg-void pl-9 pr-3 text-sm text-bone outline-none transition focus:border-electric/60"
              aria-label="Buscar en el catálogo"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex min-h-11 items-center gap-1.5 border border-line px-3">
              <Icon name="filter" size={14} className="text-bone/35" />
              <select
                value={availability}
                onChange={(event) => setAvailability(event.target.value)}
                className="bg-transparent font-mono text-[0.62rem] uppercase tracking-[0.12em] text-bone/70 outline-none"
                aria-label="Filtrar por disponibilidad"
              >
                <option value="all" className="bg-void">
                  Disponibilidad
                </option>
                {Object.entries(AVAILABILITY_LABEL).map(([value, label]) => (
                  <option key={value} value={value} className="bg-void">
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex min-h-11 items-center gap-1.5 border border-line px-3">
              <Icon name="chart" size={14} className="text-bone/35" />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="bg-transparent font-mono text-[0.62rem] uppercase tracking-[0.12em] text-bone/70 outline-none"
                aria-label="Ordenar resultados"
              >
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value} className="bg-void">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {!lockedCategory && (
        <div className="relative">
        <div className="container-nx flex gap-2 overflow-x-auto py-5 no-scrollbar">
          {[{ slug: "all", name: "Todo" }, ...categories].map((item) => {
            const active = category === item.slug;
            return (
              <button
                key={item.slug}
                onClick={() => setCategory(item.slug)}
                className={clsx(
                  "chamfer-sm shrink-0 border px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition",
                  active
                    ? "border-electric bg-electric text-white"
                    : "border-line text-bone/55 hover:border-bone/40 hover:text-bone",
                )}
                aria-pressed={active}
              >
                {item.name}
              </button>
            );
          })}
        </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-void to-transparent" />
        </div>
      )}

      <div className="container-nx pb-20">
        <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/40">
            {filtered.length} {filtered.length === 1 ? "servicio" : "servicios"}
          </p>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/25">
            {deferredQuery !== query ? "Buscando…" : "Precios de referencia"}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-5 border border-line bg-surface px-6 py-16 text-center">
            <CrownMascot className="h-44 w-auto opacity-90" label="NØVA, mascota de NØVIX" />
            <div>
              <p className="font-display text-2xl uppercase text-bone">Sin resultados</p>
              <p className="mt-2 max-w-md text-sm text-bone/45">
                No encontramos servicios con esos filtros. Prueba con otra categoría o limpia la
                búsqueda.
              </p>
            </div>
            <button
              onClick={reset}
              className="chamfer-sm border border-electric/50 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-electric transition hover:bg-electric hover:text-white"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <CompactProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
