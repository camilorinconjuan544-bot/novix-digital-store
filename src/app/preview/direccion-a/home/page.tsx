import type { Metadata } from "next";
import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { PreviewShell } from "@/components/preview-a/PreviewShell";
import { ProductCard } from "@/components/preview-a/ProductCard";
import { TrustLine } from "@/components/preview-a/TrustLine";
import { NovaGuide } from "@/components/preview-a/NovaGuide";
import { MOCK_PRODUCTS } from "@/components/preview-a/data";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/money";

export const metadata: Metadata = {
  title: "Mockup A — Home",
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    n: "01",
    title: "Elige tu plan",
    text: "Revisa duración, activación y condiciones antes de pagar.",
  },
  {
    n: "02",
    title: "Paga por Nequi o Bancolombia",
    text: "Una persona valida el pago y te confirma el monto.",
  },
  {
    n: "03",
    title: "Recibe los pasos por WhatsApp",
    text: "Te acompañamos hasta que el servicio quede activo.",
  },
];

const ORDER_STEPS = [
  ["Pedido recibido", "Tu folio queda disponible."],
  ["Pago validado", "Una persona revisó el comprobante."],
  ["Activación en proceso", "Te enviamos los pasos por WhatsApp."],
  ["Seguimiento", "Consultas el estado cuando quieras."],
];

export default function HomeMockPage() {
  return (
    <PreviewShell>
      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#7C7887]">
              Suscripciones digitales · Colombia
            </p>
            <h1 className="mt-4 max-w-2xl text-[clamp(2.6rem,5vw,4.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F2EFE8]">
              Netflix, Disney+ y Spotify con <span className="text-[#B7FF00]">activación asistida.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-[#A8A4B0]">
              Elige tu plan, paga por Nequi o Bancolombia y recibe los pasos por WhatsApp.
              Sin contraseñas y con seguimiento hasta que quede activo.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/preview/direccion-a/catalogo"
                className="inline-flex h-12 items-center gap-2 bg-[#B7FF00] px-6 text-[0.9rem] font-bold text-[#08080B] transition hover:bg-[#C8FF2E]"
              >
                Ver planes <Icon name="arrowRight" size={16} />
              </Link>
              <Link
                href="#como-funciona"
                className="inline-flex h-12 items-center gap-2 px-2 text-[0.9rem] font-semibold text-[#F2EFE8] transition hover:text-[#B7FF00]"
              >
                Cómo funciona <Icon name="arrowRight" size={15} />
              </Link>
            </div>
            <p className="mt-5 text-[0.78rem] text-[#7C7887]">
              Pago validado por una persona · Respondemos en horario hábil.
            </p>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-3">
              {MOCK_PRODUCTS.slice(0, 4).map((product) => (
                <Link
                  key={product.slug}
                  href={`/preview/direccion-a/producto/${product.slug}`}
                  className="group border border-[#26262C] bg-[#101013] transition hover:border-[#3A3A42]"
                >
                  <div className="aspect-[4/3] overflow-hidden border-b border-[#26262C]">
                    <BrandArt
                      slug={product.slug}
                      name={product.name}
                      accent={product.accent}
                      categorySlug={product.categorySlug}
                      style="caratula"
                    />
                  </div>
                  <div className="flex flex-col gap-1 p-3 sm:flex-row sm:items-end sm:justify-between sm:gap-2">
                    <div>
                      <p className="text-[0.85rem] font-bold text-[#F2EFE8]">{product.name}</p>
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#6F6B78]">
                        {product.duration}
                      </p>
                    </div>
                    <p className="text-[0.95rem] font-extrabold text-[#F2EFE8]">
                      {formatMoney(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <NovaGuide
              message="¿Te ayudo a elegir? Escríbeme por WhatsApp."
              pose="wave"
              className="mt-5 justify-end"
            />
          </div>
        </section>

        <TrustLine />

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#7C7887]">
                Planes
              </p>
              <h2 className="mt-2 text-[2rem] font-extrabold tracking-[-0.02em] text-[#F2EFE8]">
                Elige tu servicio.
              </h2>
            </div>
            <Link
              href="/preview/direccion-a/catalogo"
              className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-[#B7FF00]"
            >
              Ver catálogo completo <Icon name="arrowRight" size={14} />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>

        <section id="como-funciona" className="border-y border-[#26262C] bg-[#0C0C0F]">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#7C7887]">
              Cómo funciona
            </p>
            <h2 className="mt-2 max-w-2xl text-[2rem] font-extrabold tracking-[-0.02em] text-[#F2EFE8]">
              Tres pasos. Sin contraseñas.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {STEPS.map((step) => (
                <div key={step.n} className="border-t border-[#26262C] pt-5">
                  <span className="font-mono text-[0.65rem] text-[#B7FF00]">{step.n}</span>
                  <h3 className="mt-3 text-[1.05rem] font-bold text-[#F2EFE8]">{step.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-[#9B97A3]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#7C7887]">
                Confianza
              </p>
              <h2 className="mt-2 text-[2rem] font-extrabold tracking-[-0.02em] text-[#F2EFE8]">
                Confianza que puedes comprobar.
              </h2>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-[#A8A4B0]">
                No prometemos activación inmediata ni soporte 24/7. Prometemos un proceso claro,
                con revisión humana y un folio para consultar el estado real.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/pedido"
                  className="inline-flex h-11 items-center gap-2 bg-[#B7FF00] px-5 text-[0.85rem] font-bold text-[#08080B]"
                >
                  Consultar mi pedido
                </Link>
                <Link
                  href="/contacto"
                  className="inline-flex h-11 items-center gap-2 border border-[#26262C] px-5 text-[0.85rem] font-semibold text-[#F2EFE8]"
                >
                  Hablar por WhatsApp
                </Link>
              </div>
            </div>
            <div className="border border-[#26262C] bg-[#101013] p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#7C7887]">
                    Pedido
                  </p>
                  <p className="mt-1 font-mono text-[1.05rem] text-[#F2EFE8]">NX-8F2K</p>
                </div>
                <span className="border border-[#B7FF00]/40 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#B7FF00]">
                  Pago validado
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {ORDER_STEPS.map(([title, text], index) => (
                  <div key={title} className="flex gap-3">
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                        index < 2 ? "bg-[#B7FF00]" : "bg-[#3A3A42]"
                      }`}
                    />
                    <div>
                      <p className="text-[0.82rem] font-semibold text-[#F2EFE8]">{title}</p>
                      <p className="mt-0.5 text-[0.75rem] text-[#7C7887]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-[#26262C] pt-4 text-[0.7rem] text-[#6F6B78]">
                Ejemplo de seguimiento real. El estado se consulta con el folio.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <NovaGuide
              message="Tu pedido tiene folio y estado. No tienes que adivinar."
              pose="support"
              className="justify-end"
            />
          </div>
        </section>
      </main>
    </PreviewShell>
  );
}
