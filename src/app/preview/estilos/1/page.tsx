import Link from "next/link";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { NAV, PLANS, PRODUCTS, TRUST } from "../data";

export default function EditorialDirectionPage() {
  return (
    <main className="est-paper min-h-screen bg-[#F4EFE4] font-sans text-[#14110F]">
      <header className="sticky top-0 z-40 border-b border-[#14110F]/15 bg-[#F4EFE4]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 lg:px-8">
          <Link href="/preview/estilos" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#14110F] font-serif text-lg font-bold">
              Ø
            </span>
            <span className="font-serif text-[1.3rem] font-bold leading-none tracking-[-0.05em]">NØVIX</span>
            <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.18em] text-[#14110F]/45 sm:block">
              Señal humana · Colombia
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map((item) => (
              <a
                key={item}
                href="#"
                className="font-mono text-[0.53rem] uppercase tracking-[0.14em] text-[#14110F]/60 transition hover:text-[#1F3BE8]"
              >
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#"
            className="border border-[#14110F] px-4 py-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] transition hover:bg-[#14110F] hover:text-[#F4EFE4]"
          >
            Consultar pedido
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3 font-mono text-[0.52rem] uppercase tracking-[0.22em] text-[#1F3BE8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8552F]" />
              On air · Bogotá / Colombia
            </div>
            <h1 className="mt-6 break-words font-serif text-[clamp(2.2rem,7.2vw,7.2rem)] font-bold leading-[0.84] tracking-[-0.065em]">
              Tu entretenimiento,
              <br />
              <em className="font-normal text-[#1F3BE8]">con señal humana.</em>
            </h1>
            <p className="mt-7 max-w-[34rem] text-[0.98rem] leading-relaxed text-[#14110F]/70">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe los pasos por
              WhatsApp. Sin contraseñas y con seguimiento real.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#"
                className="bg-[#14110F] px-6 py-3.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#F4EFE4] transition hover:bg-[#1F3BE8]"
              >
                Sintoniza tu plan →
              </a>
              <a
                href="#"
                className="border-b border-[#14110F]/30 pb-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] transition hover:border-[#1F3BE8] hover:text-[#1F3BE8]"
              >
                Cómo funciona
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#14110F]/15 pt-5 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-[#14110F]/50">
              {TRUST.map((item) => (
                <span key={item}>✓ {item}</span>
              ))}
            </div>
          </div>

          <div className="relative pb-8">
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.slice(0, 4).map((product, index) => (
                <div
                  key={product.name}
                  className={`border border-[#14110F]/20 bg-[#FBF7EE] p-4 shadow-[0_12px_30px_rgba(20,17,15,0.06)] ${
                    index === 0 ? "lg:translate-y-4" : ""
                  } ${index === 3 ? "lg:-translate-y-3" : ""}`}
                >
                  <div className="flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#14110F]/40">
                    <span>0{index + 1}</span>
                    <span className="h-2 w-2 rounded-full" style={{ background: product.color }} />
                  </div>
                  <div className="mt-8 flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center font-serif text-base font-bold"
                      style={{ background: product.color, color: product.text }}
                    >
                      {product.mark}
                    </span>
                    <span className="font-serif text-[1.25rem] font-bold leading-none">{product.name}</span>
                  </div>
                  <div className="mt-2 text-[0.7rem] text-[#14110F]/55">{product.note}</div>
                  <div className="mt-6 border-t border-[#14110F]/10 pt-2 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#14110F]/45">
                    {product.price}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#14110F] bg-[#F4EFE4]">
                <svg viewBox="0 0 100 100" className="est-spin-slow absolute inset-0 h-full w-full">
                  <defs>
                    <path id="est-ed-seal" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" fill="none" />
                  </defs>
                  <text className="fill-[#14110F] text-[6.5px] uppercase tracking-[0.18em]">
                    <textPath href="#est-ed-seal">SEÑAL HUMANA · NØVIX · EDICIÓN 02 · </textPath>
                  </text>
                </svg>
                <span className="font-serif text-xl font-bold">Ø</span>
              </div>
              <div className="flex flex-1 items-center gap-3 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#14110F]/40">
                <span className="h-px flex-1 bg-[#14110F]/25" />
                Portadas de referencia
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-[#14110F]/15 bg-[#EDE6D8] py-3">
        <div className="est-marquee flex w-max items-center gap-8 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#14110F]/55">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-8">
              {PRODUCTS.map((product) => (
                <span key={`${half}-${product.name}`} className="flex items-center gap-8">
                  {product.name}
                  <span className="h-1 w-1 rounded-full bg-[#C8552F]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#14110F]/15 pb-5">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#1F3BE8]">01 / Planes</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.045em]">
              Elige cuánto dura la señal.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[0.48rem] uppercase leading-relaxed tracking-[0.12em] text-[#14110F]/45">
            Pago único · activación manual · soporte de personas
          </p>
        </div>

        <div className="grid border-b border-[#14110F]/15 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className={`border-b border-[#14110F]/15 p-6 md:border-b-0 md:border-r md:last:border-r-0 ${
                index === 1 ? "bg-[#14110F] text-[#F4EFE4]" : ""
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[0.46rem] uppercase tracking-[0.14em]">
                <span className={index === 1 ? "text-[#F4EFE4]/45" : "text-[#14110F]/40"}>0{index + 1}</span>
                <span className={index === 1 ? "text-[#E9A23B]" : "text-[#1F3BE8]"}>{plan.note}</span>
              </div>
              <div className="mt-8 font-serif text-[1.9rem] font-bold leading-none">{plan.name}</div>
              <div className="mt-3 font-serif text-[3rem] leading-none tracking-[-0.05em]">{plan.price}</div>
              <div
                className={`mt-1 font-mono text-[0.46rem] uppercase tracking-[0.14em] ${
                  index === 1 ? "text-[#F4EFE4]/45" : "text-[#14110F]/40"
                }`}
              >
                COP / periodo
              </div>
              <ul className={`mt-6 space-y-2 text-[0.76rem] ${index === 1 ? "text-[#F4EFE4]/70" : "text-[#14110F]/65"}`}>
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-2">
                    <span className={index === 1 ? "text-[#E9A23B]" : "text-[#1F3BE8]"}>+</span>
                    {perk}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex px-4 py-2.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] transition ${
                  index === 1
                    ? "bg-[#E9A23B] text-[#14110F] hover:bg-[#F4EFE4]"
                    : "border border-[#14110F] hover:bg-[#14110F] hover:text-[#F4EFE4]"
                }`}
              >
                Elegir plan →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-16 lg:px-8 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#1F3BE8]">02 / Catálogo</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.045em]">
              Lo que puedes sintonizar.
            </h2>
          </div>
          <a
            href="#"
            className="border-b border-[#14110F]/30 pb-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] hover:border-[#1F3BE8] hover:text-[#1F3BE8]"
          >
            Ver todo →
          </a>
        </div>

        <div className="grid gap-px border border-[#14110F]/15 bg-[#14110F]/15 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <a key={product.name} href="#" className="group bg-[#F4EFE4] p-5 transition hover:bg-[#FBF7EE]">
              <div className="flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#14110F]/40">
                <span>0{index + 1}</span>
                <span>{product.note}</span>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center font-serif text-base font-bold"
                  style={{ background: product.color, color: product.text }}
                >
                  {product.mark}
                </span>
                <span className="font-serif text-[1.45rem] font-bold leading-none">{product.name}</span>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#14110F]/10 pt-3">
                <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#14110F]/50">
                  {product.price}
                </span>
                <span className="font-mono text-[0.55rem] text-[#1F3BE8] transition group-hover:translate-x-1">→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#14110F] text-[#F4EFE4]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="relative border border-[#F4EFE4]/20 bg-[#F4EFE4] p-6">
            <div className="absolute left-4 top-3 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#14110F]/40">
              NØVA / tinta sobre papel
            </div>
            <div style={{ filter: "grayscale(1) contrast(1.05)" }}>
              <MascotSignal className="mx-auto h-[320px] w-auto" label="NØVA, mascota de NØVIX" />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#14110F]/15 pt-3 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#14110F]/45">
              <span>La mensajera</span>
              <span>Hecho en Colombia</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#E9A23B]">04 / Marca</p>
            <h2 className="mt-3 font-serif text-[clamp(2.6rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.05em]">
              No somos un marketplace.
              <br />
              <em className="font-normal text-[#E9A23B]">Somos la señal.</em>
            </h2>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-[#F4EFE4]/65">
              NØVIX nació para quitarle ruido a las suscripciones: un equipo pequeño, un proceso claro y una persona
              que responde. NØVA es nuestra mensajera; tú solo eliges qué ver.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { n: "01", title: "Sin cuentas compartidas", text: "Activamos sobre tu cuenta, con tu permiso." },
                { n: "02", title: "Sin letra pequeña", text: "Precio, duración y condiciones antes de pagar." },
              ].map((item) => (
                <div key={item.n} className="border-t border-[#F4EFE4]/20 pt-4">
                  <p className="font-serif text-[1.9rem] leading-none text-[#E9A23B]">{item.n}</p>
                  <p className="mt-2 text-[0.85rem] font-semibold">{item.title}</p>
                  <p className="mt-1 text-[0.76rem] leading-relaxed text-[#F4EFE4]/55">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-serif text-[1.3rem] italic text-[#F4EFE4]/80">“La señal llega. Tú eliges qué ver.”</p>
            <p className="mt-2 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#F4EFE4]/40">Equipo NØVIX</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#14110F]/15 bg-[#F4EFE4]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14110F] font-serif text-base font-bold">
                Ø
              </span>
              <span className="font-serif text-[1.2rem] font-bold tracking-[-0.05em]">NØVIX</span>
            </div>
            <p className="mt-3 max-w-xs text-[0.75rem] leading-relaxed text-[#14110F]/55">
              Entretenimiento con señal humana. Curado, activado y acompañado por personas.
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#14110F]/40">Tienda</p>
            <div className="mt-3 space-y-2 text-[0.75rem] text-[#14110F]/65">
              {NAV.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#14110F]/40">Contacto</p>
            <div className="mt-3 space-y-2 text-[0.75rem] text-[#14110F]/65">
              <p>WhatsApp</p>
              <p>hola@novix.co</p>
              <p>Bogotá, Colombia</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <p className="font-serif text-[1rem] italic text-[#14110F]/65">“La señal llega. Tú eliges qué ver.”</p>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#14110F]/35">
              © 2026 NØVIX · Edición 02
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
