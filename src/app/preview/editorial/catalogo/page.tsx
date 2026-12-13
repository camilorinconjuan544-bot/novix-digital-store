import type { Metadata } from "next";
import Link from "next/link";
import { EditorialShell } from "@/components/editorial/EditorialShell";
import { PlanRow } from "@/components/editorial/PlanRow";
import { MOCK_PRODUCTS } from "@/components/preview-a/data";

export const metadata: Metadata = {
  title: "Planes — NØVIX",
  robots: { index: false, follow: false },
};

const CATEGORIES = [
  { slug: "todas", label: "Todas" },
  ...Array.from(new Map(MOCK_PRODUCTS.map((product) => [product.categorySlug, product.category])).entries()).map(
    ([slug, label]) => ({ slug, label }),
  ),
];

export default async function EditorialCatalog({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; q?: string }>;
}) {
  const { categoria = "todas", q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const products = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory = categoria === "todas" || product.categorySlug === categoria;
    const matchesQuery =
      !query ||
      `${product.name} ${product.tagline} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  const categoryHref = (slug: string) =>
    `/preview/editorial/catalogo?categoria=${slug}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  return (
    <EditorialShell>
      <main className="mx-auto max-w-[1200px] px-5 py-10 lg:py-14">
        <div className="flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-[#8A8175]">
          <Link href="/preview/editorial/home" className="hover:text-[#171412]">Inicio</Link>
          <span>/</span>
          <span className="text-[#171412]">Planes</span>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-6 border-b border-[#D9D0C1] pb-6">
          <div>
            <h1 className="ed-serif text-[clamp(2.6rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#171412]">
              Planes
            </h1>
            <p className="mt-2 text-[0.9rem] text-[#6F675C]">
              {products.length} {products.length === 1 ? "servicio" : "servicios"} · Precios en COP
            </p>
          </div>
          <form action="/preview/editorial/catalogo" className="flex w-full max-w-sm items-center gap-3 border-b border-[#171412]/30 pb-2">
            <input type="hidden" name="categoria" value={categoria} />
            <input
              name="q"
              defaultValue={q}
              placeholder="Buscar plataforma o categoría"
              className="h-9 w-full bg-transparent text-[0.9rem] text-[#171412] outline-none placeholder:text-[#8A8175]"
            />
            <button className="text-[0.78rem] font-semibold text-[#1D3FE8]">Buscar</button>
          </form>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-14">
          <aside>
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Categorías</p>
            <nav className="mt-3 flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-2">
              {CATEGORIES.map((category) => {
                const active = category.slug === categoria;
                return (
                  <Link
                    key={category.slug}
                    href={categoryHref(category.slug)}
                    className={`text-[0.85rem] transition ${
                      active
                        ? "font-semibold text-[#171412]"
                        : "text-[#6F675C] hover:text-[#171412]"
                    }`}
                  >
                    {category.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-8 border-t border-[#D9D0C1] pt-4 text-[0.75rem] leading-relaxed text-[#8A8175]">
              Precios de referencia. Confirmamos el monto antes de pagar.
            </div>
          </aside>

          <div>
            {products.length === 0 ? (
              <div className="border-y border-[#D9D0C1] py-14 text-center">
                <p className="ed-serif text-[1.4rem] text-[#171412]">No encontramos planes con esos filtros.</p>
                <Link
                  href="/preview/editorial/catalogo"
                  className="mt-3 inline-block text-[0.82rem] font-semibold text-[#1D3FE8] underline underline-offset-4"
                >
                  Ver todos los planes
                </Link>
              </div>
            ) : (
              products.map((product) => <PlanRow key={product.slug} product={product} />)
            )}
          </div>
        </div>
      </main>
    </EditorialShell>
  );
}
