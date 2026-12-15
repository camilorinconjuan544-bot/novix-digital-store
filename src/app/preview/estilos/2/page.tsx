import Link from "next/link";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { NAV, PLANS, PRODUCTS } from "../data";

const NAV_LINKS = [
  { label: "Planes", href: "#planes" },
  { label: "Catálogo", href: "/preview/estilos/2/catalogo" },
  { label: "Cómo funciona", href: "#planes" },
  { label: "Marca", href: "#marca" },
  { label: "Preguntas", href: "/preview/estilos/2/catalogo#faq" },
];

export default function FrecuenciaDirectionPage() {
  return (
    <main className="est-grid min-h-screen overflow-hidden bg-[#06060A] font-sans text-[#F2F2F2]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06060A]/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 lg:px-8">
          <Link href="/preview/estilos" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-[#00E5FF]/50 font-mono text-xs text-[#00E5FF]">
              Ø
            </span>
            <span className="font-display text-[1.45rem] leading-none tracking-[-0.01em]">
              N<span className="text-[#00E5FF]">Ø</span>VIX
            </span>
            <span className="hidden items-end gap-0.5 sm:flex">
              <span className="h-3 w-0.5 bg-[#00E5FF]" />
              <span className="h-5 w-0.5 bg-[#D8FF3E]" />
              <span className="h-2 w-0.5 bg-[#FF2E8B]" />
            </span>
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-white/55 transition hover:text-[#00E5FF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="#"
            className="bg-[#00E5FF] px-4 py-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#06060A] transition hover:bg-[#D8FF3E]"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="relative">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#00E5FF]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-[#FF2E8B]/15 blur-[120px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pt-20">
          <div>
            <div className="flex items-center gap-3 font-mono text-[0.52rem] uppercase tracking-[0.2em] text-[#00E5FF]">
              <span className="est-pulse h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
              En vivo · señal 02
            </div>
            <h1 className="mt-6 break-words font-display text-[clamp(2.4rem,7vw,7rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Tu entretenimiento,
              <br />
              <span className="text-[#00E5FF] drop-shadow-[0_0_22px_rgba(0,229,255,0.35)]">en otra</span>
              <br />
              <span style={{ WebkitTextStroke: "1px #D8FF3E", color: "transparent" }}>frecuencia.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[0.96rem] leading-relaxed text-white/60">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe los pasos por
              WhatsApp. Sin contraseñas y con seguimiento real.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#planes"
                className="bg-[#00E5FF] px-6 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#06060A] transition hover:bg-[#D8FF3E]"
              >
                Sintoniza tu plan →
              </Link>
              <Link
                href="/preview/estilos/2/catalogo"
                className="border border-white/25 px-5 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/75 transition hover:border-[#FF2E8B] hover:text-[#FF2E8B]"
              >
                Ver catálogo
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-5 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-white/40">
              <span>
                Signal <span className="text-[#D8FF3E]">online</span>
              </span>
              <span>
                Latencia <span className="text-[#00E5FF]">0 ms</span>
              </span>
              <span>
                Soporte <span className="text-[#FF2E8B]">humano</span>
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-display text-[22rem] leading-none text-white/[0.035]">Ø</span>
            </div>
            <div className="relative grid grid-cols-2 gap-3">
              {PRODUCTS.slice(0, 4).map((product, index) => (
                <div
                  key={product.name}
                  className={`relative border border-white/12 bg-[#0B0B12]/95 p-4 transition duration-300 hover:z-10 hover:-translate-y-1 hover:rotate-0 ${
                    index === 0 ? "-rotate-2" : index === 1 ? "rotate-2" : index === 2 ? "rotate-1" : "-rotate-1"
                  }`}
                  style={{ boxShadow: `0 0 34px ${product.color}22` }}
                >
                  <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
                    <span>0{index + 1}</span>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: product.color }} />
                  </div>
                  <div className="mt-7 flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center font-display text-base"
                      style={{ background: product.color, color: product.text, boxShadow: `0 0 22px ${product.color}66` }}
                    >
                      {product.mark}
                    </span>
                    <span className="font-display text-[1.2rem] uppercase leading-none">{product.name}</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-2">
                    <span className="font-mono text-[0.44rem] uppercase tracking-[0.12em] text-white/45">
                      {product.price}
                    </span>
                    <span className="font-mono text-[0.6rem] text-[#00E5FF]">↗</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div
                className="w-20 shrink-0"
                style={{ filter: "saturate(1.25) drop-shadow(0 0 20px rgba(0,229,255,0.35))" }}
              >
                <MascotSignal className="h-20 w-auto" label="NØVA, mascota de NØVIX" />
              </div>
              <div className="flex flex-1 items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.16em] text-white/35">
                <span>Portadas de referencia</span>
                <span className="text-[#00E5FF]">04 señales</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-[#0B0B12] py-3">
        <div className="est-marquee flex w-max items-center gap-8 font-display text-[0.9rem] uppercase tracking-[0.04em] text-white/70">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-8">
              {PRODUCTS.map((product, index) => (
                <span key={`${half}-${product.name}`} className="flex items-center gap-8">
                  <span className={index % 3 === 0 ? "text-[#00E5FF]" : index % 3 === 1 ? "text-[#D8FF3E]" : "text-[#FF2E8B]"}>
                    {product.name}
                  </span>
                  <span className="text-white/25">{"//"}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="planes" className="mx-auto max-w-[1280px] scroll-mt-28 px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#00E5FF]">01 / Planes</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Tres frecuencias.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[0.46rem] uppercase leading-relaxed tracking-[0.12em] text-white/40">
            Pago único · activación manual · soporte humano
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative border bg-[#0B0B12] p-6 ${
                index === 1 ? "est-glow-cyan border-[#00E5FF]/60" : "border-white/12"
              }`}
            >
              {index === 1 && (
                <span className="absolute -top-2 left-5 bg-[#00E5FF] px-2 py-0.5 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#06060A]">
                  Más elegido
                </span>
              )}
              <div className="flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/35">
                <span>0{index + 1}</span>
                <span className={index === 1 ? "text-[#00E5FF]" : "text-[#D8FF3E]"}>{plan.note}</span>
              </div>
              <div className="mt-8 font-display text-[1.8rem] uppercase leading-none">{plan.name}</div>
              <div className={`mt-3 font-display text-[2.8rem] leading-none ${index === 1 ? "text-[#00E5FF]" : ""}`}>
                {plan.price}
              </div>
              <div className="mt-1 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/35">COP / periodo</div>
              <ul className="mt-6 space-y-2 font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.06em] text-white/55">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-2">
                    <span className={index === 1 ? "text-[#00E5FF]" : "text-[#D8FF3E]"}>+</span>
                    {perk}
                  </li>
                ))}
              </ul>
              <Link
                href="/preview/estilos/2/checkout"
                className={`mt-8 inline-flex px-4 py-2.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] transition ${
                  index === 1
                    ? "bg-[#00E5FF] text-[#06060A] hover:bg-[#D8FF3E]"
                    : "border border-white/25 text-white/75 hover:border-[#00E5FF] hover:text-[#00E5FF]"
                }`}
              >
                Seleccionar →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-16 lg:px-8 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#00E5FF]">02 / Catálogo</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Señales disponibles.
            </h2>
          </div>
          <Link
            href="/preview/estilos/2/catalogo"
            className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#00E5FF] hover:text-[#D8FF3E]"
          >
            Ver todo →
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <Link
              key={product.name}
              href={`/preview/estilos/2/producto/${product.slug}`}
              className="group relative overflow-hidden border border-white/12 bg-[#0B0B12] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#00E5FF]/60"
            >
              <span className="absolute inset-x-0 top-0 h-px" style={{ background: product.color }} />
              <div className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
                <span>0{index + 1}</span>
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
                <span className="font-display text-[1.4rem] uppercase leading-none">{product.name}</span>
              </div>
              <div className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-white/45">{product.note}</div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-white/50">{product.price}</span>
                <span className="font-mono text-[0.6rem] text-[#00E5FF] transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="marca" className="relative scroll-mt-28 overflow-hidden border-y border-white/10 bg-[#0B0B12]">
        <span className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 font-display text-[18rem] leading-none text-white/[0.025]">
          NØVIX
        </span>
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="relative flex h-[380px] items-center justify-center border border-[#00E5FF]/25 bg-[#06060A]">
            <div className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#00E5FF]/20" />
            <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#00E5FF]/10 blur-[70px]" />
            <div
              className="relative"
              style={{ filter: "saturate(1.3) drop-shadow(0 0 26px rgba(0,229,255,0.35))" }}
            >
              <MascotSignal className="h-[300px] w-auto" label="NØVA, mascota de NØVIX" />
            </div>
            <span className="absolute bottom-4 left-4 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#00E5FF]">
              NØVA / señal activa
            </span>
          </div>

          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#00E5FF]">04 / Marca</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] uppercase leading-[0.88]">
              No somos un marketplace.
              <br />
              <span className="text-[#00E5FF]">Somos la señal.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[0.92rem] leading-relaxed text-white/55">
              NØVIX nació para quitarle ruido a las suscripciones: un equipo pequeño, un proceso claro y una persona
              que responde. NØVA es nuestra mensajera; tú solo eliges qué ver.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { n: "01", title: "Sin cuentas compartidas", text: "Activamos sobre tu cuenta, con tu permiso." },
                { n: "02", title: "Sin letra pequeña", text: "Precio, duración y condiciones antes de pagar." },
              ].map((item) => (
                <div key={item.n} className="border-t border-white/15 pt-4">
                  <p className="font-display text-[1.7rem] leading-none text-[#D8FF3E]">{item.n}</p>
                  <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-white/80">{item.title}</p>
                  <p className="mt-1 text-[0.74rem] leading-relaxed text-white/45">{item.text}</p>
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
                    background: index % 3 === 0 ? "#00E5FF" : index % 3 === 1 ? "#D8FF3E" : "#FF2E8B",
                    opacity: 0.75,
                  }}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/40">
              “La señal llega. Tú eliges qué ver.” · Equipo NØVIX
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#06060A]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-[1.3rem] uppercase leading-none">
                N<span className="text-[#00E5FF]">Ø</span>VIX
              </span>
              <span className="est-blink h-4 w-1 bg-[#00E5FF]" />
            </div>
            <p className="mt-3 max-w-xs font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.08em] text-white/40">
              Entretenimiento con señal humana. Curado, activado y acompañado por personas.
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#00E5FF]">Tienda</p>
            <div className="mt-3 space-y-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/50">
              {NAV.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#00E5FF]">Contacto</p>
            <div className="mt-3 space-y-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/50">
              <p>WhatsApp</p>
              <p>hola@novix.co</p>
              <p>Bogotá, Colombia</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <p className="font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.08em] text-white/45">
              “La señal llega. Tú eliges qué ver.”
            </p>
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/30">
              © 2026 NØVIX · Edición 02
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
