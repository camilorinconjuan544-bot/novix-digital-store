import Link from "next/link";
import { PLANS, PRODUCTS } from "../../../data";
import { NeonFooter, NeonHeader, NeonPage, NeonStatusBar } from "../../neon";

export default async function NeonProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.slug === slug) ?? PRODUCTS[0];
  const related = PRODUCTS.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <NeonPage>
      <NeonStatusBar />
      <NeonHeader active="Catálogo" />

      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full blur-[130px]"
          style={{ background: `${product.color}33` }}
        />
        <div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-[#00E5FF]/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-16">
          <div className="flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/35">
            <Link href="/preview/estilos/2" className="transition hover:text-[#00E5FF]">
              NØVIX
            </Link>
            <span className="text-white/20">/</span>
            <Link href="/preview/estilos/2/catalogo" className="transition hover:text-[#00E5FF]">
              Catálogo
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-[#00E5FF]">{product.name}</span>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative overflow-hidden border border-white/12 bg-[#0B0B12] p-5">
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: `radial-gradient(circle at 50% 45%, ${product.color}33, transparent 65%)` }}
              />
              <div className="relative flex h-[300px] items-center justify-center sm:h-[380px]">
                <span
                  className="font-display text-[8rem] leading-none sm:text-[11rem]"
                  style={{ color: product.color, textShadow: `0 0 42px ${product.color}77` }}
                >
                  {product.mark}
                </span>
              </div>
              <div className="relative flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/35">
                <span>{product.name} / señal</span>
                <span className="flex items-center gap-1.5 text-[#D8FF3E]">
                  <span className="h-1 w-1 rounded-full bg-[#D8FF3E]" />
                  online
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#00E5FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
                {product.note}
              </div>
              <h1 className="mt-4 break-words font-display text-[clamp(2.6rem,5.4vw,5.2rem)] uppercase leading-[0.86] tracking-[-0.02em]">
                {product.name}
              </h1>
              <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-white/55">
                Tu {product.name} activado sobre tu propia cuenta, con precio claro y acompañamiento humano. Elige
                cuánto dura la señal y nosotros hacemos el resto.
              </p>

              <div className="mt-7 grid gap-2 sm:grid-cols-3">
                {PLANS.map((plan, index) => (
                  <button
                    key={plan.name}
                    className={`border bg-[#0B0B12] p-4 text-left transition ${
                      index === 1
                        ? "est-glow-cyan border-[#00E5FF]/70"
                        : "border-white/12 hover:border-[#00E5FF]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[0.4rem] uppercase tracking-[0.14em] text-white/30">
                      <span>0{index + 1}</span>
                      {index === 1 && <span className="text-[#00E5FF]">Elegido</span>}
                    </div>
                    <div className="mt-4 font-display text-[1.1rem] uppercase leading-none">{plan.name}</div>
                    <div className={`mt-2 font-display text-[1.55rem] leading-none ${index === 1 ? "text-[#00E5FF]" : ""}`}>
                      {plan.price}
                    </div>
                    <div className="mt-1 font-mono text-[0.38rem] uppercase tracking-[0.14em] text-white/30">
                      COP / periodo
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/preview/estilos/2/checkout"
                  className="bg-[#00E5FF] px-5 py-3 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#06060A] transition hover:bg-[#D8FF3E]"
                >
                  Agregar al pedido →
                </Link>
                <a
                  href="#"
                  className="border border-white/25 px-5 py-3 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-white/70 transition hover:border-[#FF2E8B] hover:text-[#FF2E8B]"
                >
                  Comprar por WhatsApp
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white/35">
                <span>✓ Pago validado por una persona</span>
                <span>✓ Nunca pedimos contraseñas</span>
                <span>✓ Soporte real</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { n: "01", title: "Tu cuenta", text: "Activamos sobre tu perfil, sin compartir accesos ni contraseñas." },
            { n: "02", title: "Activación", text: "Validamos el pago y dejamos la señal lista el mismo día." },
            { n: "03", title: "Soporte", text: "Una persona real por WhatsApp para acompañarte durante el plan." },
          ].map((item) => (
            <div key={item.n} className="border border-white/12 bg-[#0B0B12] p-5">
              <div className="font-display text-[1.6rem] leading-none text-[#D8FF3E]">{item.n}</div>
              <div className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/80">{item.title}</div>
              <p className="mt-2 text-[0.72rem] leading-relaxed text-white/45">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0B0B12]">
        <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#00E5FF]">$ how --it-works</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] uppercase leading-none">
                Tres pasos. Cero ruido.
              </h2>
            </div>
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/30">Activación humana</span>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {[
              { n: "01", title: "Elige", text: "Selecciona la plataforma y el tiempo de tu plan." },
              { n: "02", title: "Paga", text: "Nequi o Bancolombia. Te enviamos los datos por WhatsApp." },
              { n: "03", title: "Recibe", text: "Validamos, activamos y te acompañamos hasta que funcione." },
            ].map((step, index) => (
              <div key={step.n} className="relative border border-white/12 bg-[#06060A] p-5">
                {index < 2 && <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-[#00E5FF]/40 md:block" />}
                <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/30">
                  <span>{step.n}</span>
                  <span className="text-[#00E5FF]">step</span>
                </div>
                <div className="mt-5 font-display text-[1.4rem] uppercase leading-none">{step.title}</div>
                <p className="mt-2 text-[0.72rem] leading-relaxed text-white/45">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#00E5FF]">$ related --signals</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] uppercase leading-none">
              También te puede sonar.
            </h2>
          </div>
          <Link href="/preview/estilos/2/catalogo" className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#00E5FF] hover:text-[#D8FF3E]">
            Ver catálogo →
          </Link>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.name}
              href={`/preview/estilos/2/producto/${item.slug}`}
              className="group flex items-center justify-between gap-4 border border-white/12 bg-[#0B0B12] p-4 transition hover:border-[#00E5FF]/60"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center font-display text-sm"
                  style={{ background: item.color, color: item.text }}
                >
                  {item.mark}
                </span>
                <div>
                  <div className="font-display text-[1.1rem] uppercase leading-none">{item.name}</div>
                  <div className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-white/35">{item.price}</div>
                </div>
              </div>
              <span className="font-mono text-[0.6rem] text-[#00E5FF] transition group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </section>

      <NeonFooter />
    </NeonPage>
  );
}
