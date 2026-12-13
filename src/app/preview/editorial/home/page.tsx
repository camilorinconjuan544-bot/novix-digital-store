import type { Metadata } from "next";
import Link from "next/link";
import { EditorialShell } from "@/components/editorial/EditorialShell";
import { Cover } from "@/components/editorial/Cover";
import { PlanRow } from "@/components/editorial/PlanRow";
import { TrustStrip } from "@/components/editorial/TrustStrip";
import { Icon } from "@/components/ui/Icon";
import { MOCK_PRODUCTS } from "@/components/preview-a/data";
import { formatMoney } from "@/lib/money";

export const metadata: Metadata = {
  title: "NØVIX — Editorial clara",
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    n: "01",
    title: "Elige tu plan",
    text: "Revisa duración, activación y condiciones antes de pagar. El precio que ves es el que confirmamos.",
  },
  {
    n: "02",
    title: "Paga por Nequi o Bancolombia",
    text: "Una persona valida el pago y te confirma el monto. No cobramos nada en el sitio.",
  },
  {
    n: "03",
    title: "Recibe los pasos por WhatsApp",
    text: "Te acompañamos hasta que el servicio quede activo. Sin pedirte la contraseña de tu cuenta.",
  },
];

const FAQS = [
  {
    q: "¿Piden mi contraseña?",
    a: "No. La activación se hace contigo y nunca pedimos acceso a tu cuenta. Si alguien te la pide a nombre de NØVIX, no es nuestro equipo.",
  },
  {
    q: "¿Cuánto tarda la activación?",
    a: "Depende del plan y de la plataforma. Te confirmamos el tiempo antes de pagar y te avisamos por WhatsApp cuando esté listo.",
  },
  {
    q: "¿Puedo pagar por Nequi?",
    a: "Sí. También por transferencia Bancolombia, Daviplata o coordinando el medio por WhatsApp.",
  },
  {
    q: "¿Qué pasa si el servicio no queda activo?",
    a: "Revisamos el caso. Si no podemos activarlo, devolvemos el monto por el mismo medio de pago.",
  },
];

export default function EditorialHome() {
  const netflix = MOCK_PRODUCTS[0];
  const disney = MOCK_PRODUCTS[1];
  const spotify = MOCK_PRODUCTS[4];

  return (
    <EditorialShell>
      <section className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-16 pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pb-24 lg:pt-20">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#8A8175]">
            Suscripciones digitales · Colombia
          </p>
          <h1 className="ed-serif mt-4 max-w-2xl text-[clamp(2.8rem,5.6vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-[#171412]">
            Netflix, Disney+ y Spotify, <em className="text-[#1D3FE8]">activados contigo.</em>
          </h1>
          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-[#6F675C]">
            Elige tu plan, paga por Nequi o Bancolombia y recibe los pasos por WhatsApp. Sin contraseñas
            y con seguimiento hasta que quede activo.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="/preview/editorial/catalogo"
              className="inline-flex h-12 items-center gap-2 bg-[#1D3FE8] px-6 text-[0.88rem] font-semibold text-white transition hover:bg-[#1532C8]"
            >
              Ver planes <Icon name="arrowRight" size={16} />
            </Link>
            <Link
              href="#como-funciona"
              className="text-[0.88rem] font-semibold text-[#171412] underline decoration-[#171412]/30 underline-offset-4 transition hover:decoration-[#171412]"
            >
              Cómo funciona
            </Link>
          </div>
          <p className="mt-6 text-[0.75rem] text-[#8A8175]">
            Pago validado por una persona · Respondemos en horario hábil.
          </p>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Cover product={netflix} ratio="aspect-[4/3]" />
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <p className="ed-serif text-[1.1rem] font-semibold text-[#171412]">{netflix.name}</p>
                <p className="text-[0.75rem] text-[#8A8175]">
                  {netflix.duration} · {formatMoney(netflix.price)}
                </p>
              </div>
            </div>
            {[disney, spotify].map((product) => (
              <div key={product.slug}>
                <Cover product={product} ratio="aspect-square" />
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <p className="ed-serif text-[0.85rem] font-semibold text-[#171412]">{product.name}</p>
                  <p className="text-[0.62rem] text-[#8A8175]">{formatMoney(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-end gap-3">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#171412]/25 text-center text-[0.5rem] uppercase leading-tight tracking-[0.12em] text-[#6F675C]">
              NØ
              <br />
              COL
            </span>
            <p className="max-w-[230px] text-[0.72rem] leading-relaxed text-[#8A8175]">
              Un equipo pequeño en Colombia. Atención real, no un bot.
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Planes</p>
            <h2 className="ed-serif mt-2 text-[2.2rem] font-semibold tracking-[-0.03em] text-[#171412]">
              Elige tu servicio.
            </h2>
          </div>
          <Link
            href="/preview/editorial/catalogo"
            className="text-[0.82rem] font-semibold text-[#1D3FE8] underline underline-offset-4"
          >
            Ver catálogo completo
          </Link>
        </div>
        <div className="mt-8">
          {MOCK_PRODUCTS.map((product) => (
            <PlanRow key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section id="como-funciona" className="border-y border-[#D9D0C1] bg-[#EFE8DC]">
        <div className="mx-auto max-w-[1200px] px-5 py-16">
          <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Cómo funciona</p>
          <h2 className="ed-serif mt-2 max-w-2xl text-[2.2rem] font-semibold tracking-[-0.03em] text-[#171412]">
            Tres pasos. Sin contraseñas.
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="border-t border-[#171412]/20 pt-5">
                <span className="ed-serif text-[1.6rem] text-[#1D3FE8]">{step.n}</span>
                <h3 className="ed-serif mt-3 text-[1.25rem] font-semibold text-[#171412]">{step.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[#6F675C]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Confianza</p>
            <h2 className="ed-serif mt-2 text-[2.2rem] font-semibold tracking-[-0.03em] text-[#171412]">
              Un proceso claro, con una persona detrás.
            </h2>
            <blockquote className="ed-serif mt-6 border-l-2 border-[#1D3FE8] pl-5 text-[1.35rem] leading-snug text-[#171412]">
              “No prometemos activación inmediata ni soporte 24/7. Prometemos revisar tu pago,
              acompañarte y darte un folio para consultar el estado real.”
            </blockquote>
            <p className="mt-4 text-[0.82rem] text-[#6F675C]">Equipo NØVIX · Colombia</p>
            <p className="mt-6 max-w-lg text-[0.9rem] leading-relaxed text-[#6F675C]">
              Somos un equipo pequeño. Respondemos por WhatsApp en horario hábil, revisamos cada
              comprobante y no pedimos acceso a tus cuentas. Si algo no sale como esperabas, lo
              hablamos y lo resolvemos.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/pedido"
                className="inline-flex h-11 items-center gap-2 bg-[#1D3FE8] px-5 text-[0.82rem] font-semibold text-white transition hover:bg-[#1532C8]"
              >
                Consultar mi pedido
              </Link>
              <Link
                href="/contacto"
                className="inline-flex h-11 items-center gap-2 border border-[#171412]/20 px-5 text-[0.82rem] font-semibold text-[#171412] transition hover:border-[#171412]/50"
              >
                Hablar por WhatsApp
              </Link>
            </div>
          </div>

          <div className="border border-[#171412]/15 bg-[#FBF8F1] p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#D9D0C1] pb-4">
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Pedido</p>
                <p className="ed-mono mt-1 text-[1.2rem] font-bold text-[#171412]">NVX-8F2K</p>
              </div>
              <span className="border border-[#1D3FE8]/30 bg-[#1D3FE8]/5 px-2 py-1 text-[0.58rem] uppercase tracking-[0.12em] text-[#1D3FE8]">
                Pago validado
              </span>
            </div>
            <ol className="mt-4 space-y-3">
              {[
                { title: "Pedido recibido", text: "Tu folio queda disponible." },
                { title: "Pago validado", text: "Una persona revisó el comprobante." },
                { title: "Activación en proceso", text: "Te enviamos los pasos por WhatsApp." },
                { title: "Seguimiento", text: "Consultas el estado cuando quieras." },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      index < 2 ? "bg-[#1D3FE8]" : "bg-[#D9D0C1]"
                    }`}
                  />
                  <div>
                    <p className="text-[0.8rem] font-semibold text-[#171412]">{step.title}</p>
                    <p className="text-[0.7rem] text-[#8A8175]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-4 border-t border-[#D9D0C1] pt-4 text-[0.7rem] text-[#6F675C]">
              <p>Bancolombia · Nequi · Daviplata · WhatsApp</p>
              <p className="mt-1 text-[#8A8175]">
                Ejemplo de seguimiento real. El estado se consulta con el folio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D9D0C1]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Preguntas</p>
            <h2 className="ed-serif mt-2 text-[2.2rem] font-semibold tracking-[-0.03em] text-[#171412]">
              Lo que suelen preguntar.
            </h2>
            <Link
              href="/faq"
              className="mt-4 inline-block text-[0.82rem] font-semibold text-[#1D3FE8] underline underline-offset-4"
            >
              Ver todas las preguntas
            </Link>
          </div>
          <div className="divide-y divide-[#D9D0C1] border-y border-[#D9D0C1]">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.95rem] font-semibold text-[#171412]">
                  {item.q}
                  <span className="text-lg leading-none text-[#8A8175] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-xl text-[0.85rem] leading-relaxed text-[#6F675C]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </EditorialShell>
  );
}
