import Link from "next/link";
import { PLANS, PRODUCTS } from "../../data";
import { NeonFooter, NeonHeader, NeonPage, NeonStatusBar, NeonTicker } from "../neon";

const COMBOS = [
  {
    name: "Combo Series",
    note: "Netflix + Disney+",
    price: "desde $21.900",
    color: "#00E5FF",
    mark: "2×",
  },
  {
    name: "Combo Música",
    note: "Spotify + Prime Video",
    price: "desde $17.900",
    color: "#D8FF3E",
    mark: "♫+",
  },
  {
    name: "Combo Anime",
    note: "Crunchyroll + Max",
    price: "desde $19.900",
    color: "#FF2E8B",
    mark: "CR+",
  },
];

const FAQS = [
  {
    q: "¿Piden mi contraseña?",
    a: "Nunca. Activamos sobre tu propia cuenta y te acompañamos en el proceso.",
  },
  {
    q: "¿Cuánto tarda la activación?",
    a: "La mayoría de pedidos se activan el mismo día, después de validar el pago.",
  },
  {
    q: "¿Puedo cambiar de plan?",
    a: "Sí. Escríbenos por WhatsApp y ajustamos la frecuencia de tu señal.",
  },
  {
    q: "¿Qué pasa si falla algo?",
    a: "Respondemos por WhatsApp y lo resolvemos contigo, persona a persona.",
  },
];

export default function NeonCatalogPage() {
  const featured = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);

  return (
    <NeonPage>
      <NeonStatusBar />
      <NeonHeader active="Catálogo" />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#00E5FF]/18 blur-[130px]" />
        <div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-[#FF2E8B]/14 blur-[120px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/35">
            <Link href="/preview/estilos/2" className="transition hover:text-[#00E5FF]">
              NØVIX
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-[#00E5FF]">Catálogo</span>
          </div>
          <h1 className="mt-5 max-w-4xl break-words font-display text-[clamp(2.6rem,6vw,6rem)] uppercase leading-[0.86] tracking-[-0.02em]">
            Elige tu <span className="text-[#00E5FF]">señal.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-white/55">
            Streaming, música, anime y combos. Todos los planes se activan sobre tu cuenta, con pago por Nequi o
            Bancolombia y acompañamiento por WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {["Todas", "Streaming", "Música", "Anime", "Combos"].map((filter, index) => (
              <button
                key={filter}
                className={`border px-3 py-2 font-mono text-[0.46rem] uppercase tracking-[0.14em] transition ${
                  index === 0
                    ? "border-[#00E5FF] bg-[#00E5FF] text-[#06060A]"
                    : "border-white/15 text-white/50 hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
                }`}
              >
                [ {filter} ]
              </button>
            ))}
            <div className="ml-auto flex min-w-[220px] flex-1 items-center gap-2 border border-white/15 px-3 py-2 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-white/30 sm:flex-none">
              <span className="text-[#00E5FF]">&gt;</span>
              buscar plataforma...
              <span className="est-blink ml-auto h-3 w-1 bg-[#00E5FF]" />
            </div>
          </div>
        </div>
      </section>

      <NeonTicker />

      <section className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#00E5FF]">$ query --available</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] uppercase leading-none">
              Señales disponibles.
            </h2>
          </div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/30">
            09 señales · activación humana
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div
            className="relative overflow-hidden border border-[#E50914]/40 bg-[#0B0B12] p-6 sm:col-span-2 lg:col-span-3"
            style={{ boxShadow: "0 0 70px rgba(229,9,20,0.12)" }}
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#E50914]/25 blur-[90px]" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-5">
                <span
                  className="flex h-16 w-16 items-center justify-center font-display text-3xl"
                  style={{ background: featured.color, color: featured.text, boxShadow: "0 0 32px rgba(229,9,20,0.45)" }}
                >
                  {featured.mark}
                </span>
                <div>
                  <div className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#FF2E8B]">
                    Señal destacada
                  </div>
                  <div className="mt-1 font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-none">
                    {featured.name}
                  </div>
                  <div className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/45">
                    {featured.note} · {featured.price}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/preview/estilos/2/producto/${featured.slug}`}
                  className="bg-[#00E5FF] px-5 py-3 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#06060A] transition hover:bg-[#D8FF3E]"
                >
                  Ver planes →
                </Link>
                <Link
                  href="/preview/estilos/2/checkout"
                  className="border border-white/25 px-5 py-3 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-white/70 transition hover:border-[#FF2E8B] hover:text-[#FF2E8B]"
                >
                  Comprar ya
                </Link>
              </div>
            </div>
          </div>

          {rest.map((product, index) => (
            <Link
              key={product.name}
              href={`/preview/estilos/2/producto/${product.slug}`}
              className="group relative overflow-hidden border border-white/12 bg-[#0B0B12] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#00E5FF]/60"
            >
              <span className="absolute inset-x-0 top-0 h-px" style={{ background: product.color }} />
              <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
                <span>0{index + 2}</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-[#D8FF3E]" />
                  Disponible
                </span>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center font-display text-base"
                  style={{ background: product.color, color: product.text, boxShadow: `0 0 22px ${product.color}55` }}
                >
                  {product.mark}
                </span>
                <span className="font-display text-[1.35rem] uppercase leading-none">{product.name}</span>
              </div>
              <div className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-white/45">{product.note}</div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-white/50">{product.price}</span>
                <span className="font-mono text-[0.6rem] text-[#00E5FF] transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}

          {COMBOS.map((combo) => (
            <a
              key={combo.name}
              href="#"
              className="group relative overflow-hidden border border-white/12 bg-[#0B0B12] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D8FF3E]/60"
            >
              <span className="absolute inset-x-0 top-0 h-px" style={{ background: combo.color }} />
              <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
                <span>combo</span>
                <span className="text-[#D8FF3E]">Ahorra</span>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center font-display text-base"
                  style={{ background: combo.color, color: "#06060A", boxShadow: `0 0 22px ${combo.color}55` }}
                >
                  {combo.mark}
                </span>
                <span className="font-display text-[1.35rem] uppercase leading-none">{combo.name}</span>
              </div>
              <div className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-white/45">{combo.note}</div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-white/50">{combo.price}</span>
                <span className="font-mono text-[0.6rem] text-[#D8FF3E] transition group-hover:translate-x-1">→</span>
              </div>
            </a>
          ))}

          <Link
            href="/preview/estilos/2/catalogo"
            className="group flex min-h-[150px] flex-col justify-between border border-dashed border-white/20 bg-[#06060A] p-5 transition hover:border-[#00E5FF]/60"
          >
            <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/30">+ más señales</span>
            <span className="font-display text-[1.35rem] uppercase leading-none text-white/55">
              Ver todo el catálogo <span className="text-[#00E5FF] transition group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>
      </section>

      <section id="planes" className="scroll-mt-28 border-y border-white/10 bg-[#0B0B12]">
        <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#00E5FF]">$ list --plans</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] uppercase leading-none">
                La frecuencia que elijas.
              </h2>
            </div>
            <Link
              href="/preview/estilos/2/checkout"
              className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#00E5FF] hover:text-[#D8FF3E]"
            >
              Ir al checkout →
            </Link>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {PLANS.map((plan, index) => (
              <div
                key={plan.name}
                className={`border bg-[#06060A] p-5 ${
                  index === 1 ? "est-glow-cyan border-[#00E5FF]/60" : "border-white/12"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
                  <span>0{index + 1}</span>
                  <span className={index === 1 ? "text-[#00E5FF]" : "text-[#D8FF3E]"}>{plan.note}</span>
                </div>
                <div className="mt-5 font-display text-[1.3rem] uppercase leading-none">{plan.name}</div>
                <div className={`mt-2 font-display text-[2rem] leading-none ${index === 1 ? "text-[#00E5FF]" : ""}`}>
                  {plan.price}
                </div>
                <div className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/30">
                  COP / periodo
                </div>
                <Link
                  href="/preview/estilos/2/checkout"
                  className={`mt-5 block border px-3 py-2.5 text-center font-mono text-[0.46rem] uppercase tracking-[0.14em] transition ${
                    index === 1
                      ? "border-[#00E5FF] bg-[#00E5FF] text-[#06060A] hover:bg-[#D8FF3E]"
                      : "border-white/25 text-white/65 hover:border-[#00E5FF] hover:text-[#00E5FF]"
                  }`}
                >
                  [ elegir ]
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-[1280px] scroll-mt-28 px-5 py-14 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#00E5FF]">$ help --faq</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] uppercase leading-none">
              Preguntas frecuentes.
            </h2>
          </div>
          <a href="#" className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#00E5FF] hover:text-[#D8FF3E]">
            Hablar con una persona →
          </a>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {FAQS.map((faq, index) => (
            <div key={faq.q} className="border border-white/12 bg-[#0B0B12] p-5">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.06em] text-white/80">
                  {faq.q}
                </p>
                <span className="font-mono text-[0.5rem] text-[#00E5FF]">0{index + 1}</span>
              </div>
              <p className="mt-3 text-[0.72rem] leading-relaxed text-white/45">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <NeonFooter />
    </NeonPage>
  );
}
