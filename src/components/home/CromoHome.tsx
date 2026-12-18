import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Marquee } from "@/components/ui/Marquee";
import { OrderLookupForm } from "@/app/pedido/OrderLookupForm";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";
import type { ReactNode } from "react";
import type { ProductView } from "@/lib/types";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";

const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Pago validado por una persona", text: "Revisamos el comprobante antes de activar." },
  { icon: "eye", title: "Tu pedido tiene folio", text: "Consultas el estado real cuando quieras." },
  { icon: "lock", title: "Nunca pedimos contraseñas", text: "La activación se hace contigo." },
  { icon: "whatsapp", title: "Soporte por WhatsApp", text: "Respondemos en horario hábil." },
];

const STEPS: { n: string; title: string; text: string; icon: IconName }[] = [
  {
    n: "01",
    title: "Elige tu plan",
    text: "Mira la ficha, la duración y las condiciones antes de pagar.",
    icon: "search",
  },
  {
    n: "02",
    title: "Paga por Nequi o Bancolombia",
    text: "Una persona valida el pago y te confirma el monto.",
    icon: "bank",
  },
  {
    n: "03",
    title: "Recibe los pasos por WhatsApp",
    text: "Te acompañamos hasta que el servicio quede activo.",
    icon: "whatsapp",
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

const TRACK_STEPS = [
  { n: "01", title: "Pedido recibido", time: "10:42", state: "done" },
  { n: "02", title: "Pago validado", time: "10:48", state: "done" },
  { n: "03", title: "Activando señal", time: "10:51", state: "active" },
  { n: "04", title: "Listo", time: "—", state: "pending" },
];

function ChromeStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2Z" />
    </svg>
  );
}

export function CromoHome({ products, hero }: { products: ProductView[]; hero?: ReactNode }) {
  const items = products.length >= 4 ? products.slice(0, 6) : FALLBACK_PRODUCTS;
  const heroProducts = items.slice(0, 4);
  const platforms = items.map((product) => product.name.toUpperCase());

  return (
    <>
      {hero ?? (
      <section className="chrome-grid relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-electric/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-neon/15 blur-[120px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pt-20">
          <div>
            <div className="flex items-center gap-3 font-mono text-[0.52rem] uppercase tracking-[0.2em] text-electric">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-electric" />
              En vivo · versión 2.0
            </div>
            <h1 className="mt-6 break-words font-display text-[clamp(2.5rem,7vw,6.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Tu entretenimiento,
              <br />
              <span className="text-electric">versión</span>
              <br />
              <span className="italic">2.0.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[0.96rem] leading-relaxed text-muted">
              Streaming, música y anime con una interfaz que se siente nueva. Activación humana, pagos claros y
              soporte real, sin perder el brillo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/catalogo"
                className="chamfer-sm bg-electric px-6 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white transition hover:bg-[#6d28d9]"
              >
                Elegir mi señal →
              </Link>
              <Link
                href="#planes"
                className="chamfer-sm border border-bone/20 px-5 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/75 transition hover:border-electric hover:text-electric"
              >
                Ver planes
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-5 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-muted">
              <span>
                Señal <span className="text-electric">online</span>
              </span>
              <span>
                Pago <span className="text-acid">validado</span>
              </span>
              <span>
                Soporte <span className="text-neon">humano</span>
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-[380px]">
              <div className="chrome-orb absolute inset-6 rounded-full" />
              <div className="chrome-sheen absolute inset-0 rounded-full" />
              <span className="absolute inset-0 flex items-center justify-center font-display text-7xl italic leading-none">
                NØ
              </span>
              <span className="absolute right-4 top-10 flex h-9 w-9 items-center justify-center rounded-full bg-acid text-bone shadow-lg">
                <ChromeStar className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {heroProducts.slice(0, 2).map((product, index) => (
                <Link
                  key={product.slug}
                  href={`/producto/${product.slug}`}
                  className="group border border-line bg-surface p-3 transition duration-300 hover:-translate-y-1 hover:border-electric/50"
                  style={{ boxShadow: `0 18px 40px ${product.accent}18` }}
                >
                  <div className="flex items-center justify-between font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
                    <span>0{index + 1}</span>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: product.accent }} />
                  </div>
                  <div className="mt-3 aspect-[4/3] overflow-hidden border border-line">
                    <BrandArt
                      slug={product.slug}
                      name={product.name}
                      accent={product.accent}
                      categorySlug={product.category.slug}
                      style="caratula"
                    />
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <span className="font-display text-[1rem] uppercase leading-none">{product.name}</span>
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.08em] text-muted">
                      {formatMoney(product.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border border-line bg-surface p-4">
              <div>
                <p className="font-mono text-[0.42rem] uppercase tracking-[0.18em] text-muted">Ahora en foco</p>
                <p className="mt-1 font-display text-xl italic leading-none">{heroProducts[0]?.name ?? "Netflix"}</p>
              </div>
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-electric">Y2K / 01</span>
            </div>
          </div>
        </div>
      </section>
      )}

      <Marquee
        items={platforms}
        className="border-y border-line bg-surface font-display text-[0.9rem] uppercase tracking-[0.04em] text-bone/70"
        speed="slow"
      />

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {TRUST.map((item) => (
            <div key={item.title} className="flex gap-3">
              <Icon name={item.icon} size={17} className="mt-0.5 shrink-0 text-electric" />
              <div>
                <p className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/75">{item.title}</p>
                <p className="mt-1 text-[0.68rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="planes" className="scroll-mt-28 border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Catálogo / planes</p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
                Elige tu señal.
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-electric hover:text-acid"
            >
              Ver catálogo completo →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="como" className="mx-auto max-w-[1280px] scroll-mt-28 px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Cómo funciona</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Tres pasos. Cero ruido.
            </h2>
          </div>
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">Activación humana</span>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.n} className="relative border border-line bg-surface p-5">
              {index < 2 && <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-electric/40 md:block" />}
              <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-muted">
                <span>{step.n}</span>
                <Icon name={step.icon} size={16} className="text-electric" />
              </div>
              <div className="mt-5 font-display text-[1.4rem] uppercase leading-none">{step.title}</div>
              <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="marca" className="relative scroll-mt-28 overflow-hidden border-y border-line bg-surface">
        <span className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 font-display text-[18rem] leading-none text-bone/[0.035]">
          NØVIX
        </span>
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="relative flex h-[380px] items-center justify-center overflow-hidden border border-line bg-void">
            <div className="chrome-orb absolute h-72 w-72 rounded-full opacity-70" />
            <div className="chrome-sheen absolute h-72 w-72 rounded-full opacity-60" />
            <div className="relative" style={{ filter: "saturate(1.2) drop-shadow(0 18px 30px rgba(10,10,10,0.18))" }}>
              <MascotSignal className="h-[300px] w-auto" label="NØVA, mascota de NØVIX" />
            </div>
            <span className="absolute bottom-4 left-4 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-electric">
              NØVA / futuro
            </span>
          </div>

          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-electric">04 / Marca</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] uppercase leading-[0.88]">
              El futuro también
              <br />
              <span className="italic text-electric">se siente humano.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[0.92rem] leading-relaxed text-muted">
              NØVIX nació para quitarle ruido a las suscripciones: un equipo pequeño, un proceso claro y una persona
              que responde. NØVA es nuestra guía; tú solo eliges qué ver.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { n: "01", title: "Sin cuentas compartidas", text: "Activamos sobre tu cuenta, con tu permiso." },
                { n: "02", title: "Sin letra pequeña", text: "Precio, duración y condiciones antes de pagar." },
              ].map((item) => (
                <div key={item.n} className="border-t border-line pt-4">
                  <p className="font-display text-[1.7rem] leading-none text-acid">{item.n}</p>
                  <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-bone/80">{item.title}</p>
                  <p className="mt-1 text-[0.74rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-end gap-1">
              {[18, 34, 24, 42, 30, 48, 22, 38, 16, 28].map((height, index) => (
                <span
                  key={index}
                  className="w-1.5"
                  style={{
                    height,
                    background: index % 3 === 0 ? "#7C3AED" : index % 3 === 1 ? "#F472B6" : "#06B6D4",
                    opacity: 0.75,
                  }}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-muted">
              “La señal llega. Tú eliges qué ver.” · Equipo NØVIX
            </p>
          </div>
        </div>
      </section>

      <section id="seguimiento" className="mx-auto max-w-[1280px] scroll-mt-28 px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Seguimiento</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Consulta tu pedido.
            </h2>
            <p className="mt-4 max-w-lg text-[0.9rem] leading-relaxed text-muted">
              Ingresa el folio que te enviamos por WhatsApp. Verás el estado real, el pago validado y el avance de la
              activación.
            </p>
            <OrderLookupForm />
            <p className="mt-3 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-muted">
              Ejemplo: NX-8F2K · también puedes escribirnos por WhatsApp
            </p>
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-bone/60 transition hover:border-electric hover:text-electric"
            >
              <Icon name="whatsapp" size={14} />
              Hablar con una persona
            </a>
          </div>

          <div className="border border-line bg-surface p-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/70">Estado del pedido</p>
              <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">live</span>
            </div>
            <div className="mt-5">
              {TRACK_STEPS.map((step, index) => (
                <div key={step.n} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < TRACK_STEPS.length - 1 && (
                    <span
                      className={`absolute left-[9px] top-5 h-full w-px ${
                        step.state === "done" ? "bg-electric/50" : "bg-line"
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border text-[0.36rem] ${
                      step.state === "done"
                        ? "border-electric bg-electric text-white"
                        : step.state === "active"
                          ? "pulse-dot border-acid bg-acid text-bone"
                          : "border-line bg-surface text-muted"
                    }`}
                  >
                    {step.state === "done" ? "✓" : ""}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p
                        className={`font-mono text-[0.56rem] uppercase tracking-[0.1em] ${
                          step.state === "pending" ? "text-muted" : "text-bone/80"
                        }`}
                      >
                        {step.n} / {step.title}
                      </p>
                      <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-muted">{step.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-line pt-3 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-muted">
              <span>Folio NX-8F2K</span>
              <span className="text-acid">señal activa</span>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Preguntas</p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
                Preguntas frecuentes.
              </h2>
            </div>
            <Link
              href="/faq"
              className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-electric hover:text-acid"
            >
              Ver todas →
            </Link>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {FAQS.map((faq, index) => (
              <div key={faq.q} className="border border-line bg-void p-5">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.06em] text-bone/80">
                    {faq.q}
                  </p>
                  <span className="font-mono text-[0.5rem] text-electric">0{index + 1}</span>
                </div>
                <p className="mt-3 text-[0.72rem] leading-relaxed text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-line">
        <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-electric/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-neon/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 py-16 text-center lg:py-24">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Listo cuando tú lo estés</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] uppercase leading-[0.88]">
            La señal llega.
            <br />
            <span className="italic text-electric">Tú eliges qué ver.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.9rem] leading-relaxed text-muted">
            Elige tu plataforma, paga por Nequi o Bancolombia y recibe los pasos por WhatsApp. Sin contraseñas, con
            seguimiento real.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/catalogo"
              className="chamfer-sm bg-electric px-6 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white transition hover:bg-[#6d28d9]"
            >
              Elegir mi señal →
            </Link>
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer-sm border border-bone/20 px-5 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/75 transition hover:border-electric hover:text-electric"
            >
              Hablar con una persona
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
