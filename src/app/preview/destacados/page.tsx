import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import {
  ComparadorHeader,
  ComparadorRow,
  EscaparateCard,
  FichaCard,
  TicketCard,
  type FeaturedVariant,
} from "@/components/shop/FeaturedCards";
import { getProducts } from "@/lib/services/catalog";

export const dynamic = "force-dynamic";

const OPTIONS: { key: FeaturedVariant; label: string }[] = [
  { key: "a", label: "A · Ficha técnica" },
  { key: "b", label: "B · Boleto" },
  { key: "c", label: "C · Escaparate" },
  { key: "d", label: "D · Comparador" },
];

export default async function PreviewDestacadosPage({
  searchParams,
}: {
  searchParams: Promise<{ opt?: string }>;
}) {
  const { opt } = await searchParams;
  const variant = OPTIONS.find((item) => item.key === opt)?.key ?? "a";
  const products = await getProducts({ featured: true, limit: 6 });

  return (
    <>
      <div className="container-nx pt-10">
        <div className="flex flex-wrap gap-2">
          {OPTIONS.map((item) => (
            <Link
              key={item.key}
              href={`/preview/destacados?opt=${item.key}`}
              className={`border px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] ${
                item.key === variant ? "border-acid bg-acid text-void" : "border-line text-bone/60"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <section className="container-nx py-16 md:py-24">
        <SectionHeading
          eyebrow="Selección NØVIX"
          title={
            <>
              Productos <span className="text-electric">destacados</span>.
            </>
          }
          description="Las fichas con la información completa: modalidad, duración, condiciones y disponibilidad real."
          action={
            <ButtonLink href="/catalogo" variant="secondary" icon="grid">
              Catálogo completo
            </ButtonLink>
          }
        />

        {variant === "d" ? (
          <div className="mt-10 border border-line bg-surface">
            <ComparadorHeader />
            {products.map((product) => (
              <ComparadorRow key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) =>
              variant === "a" ? (
                <FichaCard key={product.slug} product={product} />
              ) : variant === "b" ? (
                <TicketCard key={product.slug} product={product} />
              ) : (
                <EscaparateCard key={product.slug} product={product} />
              ),
            )}
          </div>
        )}

        <p className="mt-6 font-mono text-[0.6rem] leading-relaxed tracking-[0.04em] text-bone/30">
          Los precios marcados como REF. son referencias publicadas por el catálogo y se confirman por
          WhatsApp antes de cualquier pago.
        </p>
      </section>
    </>
  );
}
