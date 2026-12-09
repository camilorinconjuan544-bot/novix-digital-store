import Link from "next/link";
import { ComboArt, type ComboArtStyle } from "@/components/shop/ComboArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Price } from "@/components/ui/Price";
import { Icon } from "@/components/ui/Icon";
import { getCombos } from "@/lib/services/combos";
import { formatMoney } from "@/lib/money";
import type { ComboView } from "@/lib/types";

export const dynamic = "force-dynamic";

const STYLES: { key: ComboArtStyle; label: string }[] = [
  { key: "caja", label: "A · Caja" },
  { key: "recibo", label: "B · Recibo" },
  { key: "orbita", label: "C · Órbitas" },
  { key: "marcador", label: "D · Marcador" },
];

function Services({ combo }: { combo: ComboView }) {
  return (
    <ul className="space-y-1.5">
      {combo.products.map((product) => (
        <li key={product.slug} className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[0.8rem] text-bone/70">
            <span className="h-1.5 w-1.5 shrink-0" style={{ backgroundColor: product.accent }} />
            {product.name}
          </span>
          <span className="font-mono text-[0.62rem] text-bone/30 line-through">
            {formatMoney(product.price)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Cta({ combo }: { combo: ComboView }) {
  return (
    <div className="flex items-center gap-2">
      <button className="chamfer-sm flex h-10 flex-1 items-center justify-center gap-2 bg-acid font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-void">
        <Icon name="plus" size={14} />
        Agregar combo
      </button>
      <Link
        href={`/combos#${combo.slug}`}
        className="chamfer-sm flex h-10 items-center gap-1.5 border border-line px-3 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/60"
      >
        Condiciones
        <Icon name="info" size={12} />
      </Link>
    </div>
  );
}

export default async function PreviewCombosPage({
  searchParams,
}: {
  searchParams: Promise<{ style?: string }>;
}) {
  const { style: raw } = await searchParams;
  const style = STYLES.find((item) => item.key === raw)?.key ?? "caja";
  const combos = await getCombos();

  return (
    <section className="container-nx py-16">
      <div className="mb-8 flex flex-wrap gap-2">
        {STYLES.map((item) => (
          <Link
            key={item.key}
            href={`/preview/combos?style=${item.key}`}
            className={`border px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] ${
              item.key === style ? "border-acid bg-acid text-void" : "border-line text-bone/60"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <SectionHeading
        eyebrow="Combos y promociones"
        title={
          <>
            Más servicios, <span className="text-acid">menos gastos</span>.
          </>
        }
        description="El ahorro se calcula solo con los precios de cada servicio y las condiciones están a la vista antes de pagar."
      />

      {style === "marcador" ? (
        <div className="mt-10 space-y-4">
          {combos.map((combo) => (
            <article key={combo.slug} className="grid gap-0 border border-line bg-surface md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="aspect-[4/3] border-b border-line md:border-b-0 md:border-r">
                <ComboArt combo={combo} style="marcador" />
              </div>
              <div className="flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="display text-2xl leading-none text-bone">{combo.name}</h3>
                  <span className="chamfer-sm border border-acid/40 bg-acid/10 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-acid">
                    -{combo.discountPercent}%
                  </span>
                </div>
                <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/35">
                  {combo.tagline}
                </p>
                <div className="mt-4">
                  <Services combo={combo} />
                </div>
                <p className="mt-3 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-bone/40">
                  {combo.description}
                </p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                  <div>
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/30">Antes {formatMoney(combo.subtotal)}</p>
                    <Price cents={combo.total} size="md" verified={false} />
                  </div>
                </div>
                <div className="mt-4">
                  <Cta combo={combo} />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : style === "recibo" ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {combos.map((combo) => (
            <article key={combo.slug} className="group border border-line bg-surface p-3">
              <div className="aspect-[4/5] overflow-hidden">
                <ComboArt combo={combo} style="recibo" />
              </div>
              <div className="mt-3">
                <Cta combo={combo} />
              </div>
              <p className="mt-2 text-center font-mono text-[0.5rem] uppercase tracking-[0.12em] text-bone/25">
                Precio final confirmado por WhatsApp
              </p>
            </article>
          ))}
        </div>
      ) : style === "orbita" ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {combos.map((combo) => (
            <article key={combo.slug} className="flex flex-col border border-line bg-surface">
              <div className="aspect-[4/3] border-b border-line">
                <ComboArt combo={combo} style="orbita" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="display text-2xl leading-none text-bone">{combo.name}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {combo.products.map((product) => (
                    <span
                      key={product.slug}
                      className="border px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em]"
                      style={{ borderColor: `${product.accent}55`, color: product.accent }}
                    >
                      {product.name}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <Price cents={combo.total} size="sm" verified={false} />
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-acid">
                    Ahorras {formatMoney(combo.savings)}
                  </span>
                </div>
                <div className="mt-auto pt-4">
                  <Cta combo={combo} />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {combos.map((combo) => (
            <article key={combo.slug} className="flex flex-col border border-line bg-surface">
              <div className="aspect-[4/3] border-b border-line">
                <ComboArt combo={combo} style="caja" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="display text-2xl leading-none text-bone">{combo.name}</h3>
                <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/35">
                  {combo.tagline}
                </p>
                <div className="mt-4">
                  <Services combo={combo} />
                </div>
                <div className="mt-4 border-t border-line pt-3">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/30">Antes {formatMoney(combo.subtotal)}</p>
                      <Price cents={combo.total} size="md" verified={false} />
                    </div>
                    <span className="chamfer-sm bg-acid/15 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-acid">
                      -{combo.discountPercent}%
                    </span>
                  </div>
                </div>
                <div className="mt-auto pt-4">
                  <Cta combo={combo} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
