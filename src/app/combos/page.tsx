import type { Metadata } from "next";
import Link from "next/link";
import { ComboCard } from "@/components/shop/ComboCard";
import { Mascot } from "@/components/brand/Mascot";
import { Icon } from "@/components/ui/Icon";
import { SITE_URL, STORE_NAME } from "@/lib/constants";
import { getCombos } from "@/lib/services/combos";

export const revalidate = 300;

import { ogImage } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Combos y promociones",
  description:
    "NØVIX DUO, NØVIX TRIPLE y NØVIX MAX: combina servicios de streaming, música y anime con ahorro calculado sobre los precios publicados.",
  alternates: { canonical: "/combos" },
  openGraph: {
    title: "Combos y promociones — NØVIX",
    description: "Ahorro real sobre el catálogo: DUO, TRIPLE y MAX.",
    url: `${SITE_URL}/combos`,
    images: ogImage("Combos y promociones", "PROMOCIONES"),
  },
};

export default async function CombosPage() {
  const combos = await getCombos();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_90%_at_25%_0%,rgba(183,255,0,0.14),transparent_55%),radial-gradient(70%_70%_at_80%_20%,rgba(160,32,240,0.25),transparent_60%)]" />
        <div className="container-nx relative grid gap-8 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-16">
          <div>
            <nav
              aria-label="Ruta de navegación"
              className="mb-6 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35"
            >
              <Link href="/" className="transition hover:text-bone">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-bone/70">Combos</span>
            </nav>
            <span className="eyebrow text-acid">Promociones vigentes</span>
            <h1 className="display mt-4 text-[clamp(2.8rem,7vw,5.4rem)] text-bone">
              Más servicios.
              <br />
              <span className="text-acid">Menos gasto.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/55 md:text-base">
              El ahorro se calcula sobre los precios publicados de cada servicio. No hay descuentos
              inventados: si el combo no aplica, el sistema no lo cobra.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "Puedes agregar el combo completo al carrito con un clic.",
                "El descuento se valida en el servidor al confirmar el pedido.",
                "Si un servicio del combo no está disponible, te avisamos antes de cobrar.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-bone/55">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-acid" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            <Mascot variant="promo" className="w-full" label="Personaje NØVIX señalando promociones" />
          </div>
        </div>
      </section>

      <section className="container-nx py-12 md:py-16">
        {combos.length === 0 ? (
          <div className="border border-line bg-[#0A0810] p-10 text-center">
            <p className="font-display text-2xl uppercase text-bone">Sin promociones activas</p>
            <p className="mt-2 text-sm text-bone/45">
              Vuelve pronto o consulta el catálogo completo.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {combos.map((combo) => (
              <div key={combo.slug} id={combo.slug} className="flex h-full scroll-mt-28 flex-col">
                <ComboCard combo={combo} />
                <div className="mt-3 space-y-1.5 border border-line/60 bg-[#0A0810] p-4">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/30">
                    Condiciones
                  </p>
                  <p className="text-[0.75rem] leading-relaxed text-bone/45">{combo.description}</p>
                  {combo.startsAt && (
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/25">
                      Vigente desde{" "}
                      {new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" }).format(new Date(combo.startsAt))}
                    </p>
                  )}
                  {combo.endsAt && (
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/25">
                      Hasta{" "}
                      {new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" }).format(new Date(combo.endsAt))}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-line bg-[#0A0810]">
        <div className="container-nx grid gap-6 py-12 md:grid-cols-3">
          {[
            {
              title: "¿Cómo aplico el combo?",
              text: "Agrega el combo al carrito. El descuento aparece en el resumen y se recalcula en el servidor al confirmar el pedido.",
            },
            {
              title: "¿Puedo combinar promociones?",
              text: "Los combos no son acumulables entre sí. Solo se aplica un combo por pedido.",
            },
            {
              title: "¿El descuento es permanente?",
              text: "Cada combo tiene vigencia y disponibilidad. Si cambia el precio de un servicio, el ahorro se recalcula.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h2 className="text-sm font-semibold text-bone">{item.title}</h2>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-bone/45">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="container-nx py-8 font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-bone/25">
        Los precios mostrados son de referencia y se confirman antes de cualquier pago. {STORE_NAME} no
        está afiliado a las plataformas mencionadas; cada servicio se sujeta a sus propios términos y
        disponibilidad.
      </p>
    </>
  );
}
