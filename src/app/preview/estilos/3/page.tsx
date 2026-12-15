import Link from "next/link";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { NAV, PLANS, PRODUCTS, TRUST } from "../data";

export default function CasaDirectionPage() {
  return (
    <main className="est-grain min-h-screen bg-[#F6F1E7] font-sans text-[#1B1512]">
      <div className="border-b border-[#1B1512]/10 bg-[#1B1512] text-[#F6F1E7]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-2 font-sans text-[0.46rem] uppercase tracking-[0.22em] text-[#F6F1E7]/60 lg:px-8">
          <span>Envíos a toda Colombia</span>
          <span className="hidden sm:block">Atención personal · WhatsApp</span>
          <span className="text-[#C9A86A]">Casa NØVIX · Edición 02</span>
        </div>
      </div>

      <header className="border-b border-[#1B1512]/12">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-4 px-5 py-6 md:grid-cols-3 lg:px-8">
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.slice(0, 3).map((item) => (
              <a
                key={item}
                href="#"
                className="font-sans text-[0.5rem] uppercase tracking-[0.2em] text-[#1B1512]/55 transition hover:text-[#B5522F]"
              >
                {item}
              </a>
            ))}
          </nav>
          <Link href="/preview/estilos" className="flex flex-col items-start md:items-center">
            <span className="font-serif text-[1.6rem] leading-none tracking-[0.16em]">NØVIX</span>
            <span className="mt-1 font-sans text-[0.4rem] uppercase tracking-[0.38em] text-[#B08A3E]">Digital store</span>
          </Link>
          <div className="hidden items-center justify-end gap-6 md:flex">
            {NAV.slice(3).map((item) => (
              <a
                key={item}
                href="#"
                className="font-sans text-[0.5rem] uppercase tracking-[0.2em] text-[#1B1512]/55 transition hover:text-[#B5522F]"
              >
                {item}
              </a>
            ))}
            <a
              href="#"
              className="border-b border-[#1B1512]/30 pb-1 font-sans text-[0.5rem] uppercase tracking-[0.18em] transition hover:border-[#B5522F] hover:text-[#B5522F]"
            >
              Consultar pedido
            </a>
          </div>
          <a
            href="#"
            className="justify-self-end border border-[#1B1512]/25 px-4 py-2 font-sans text-[0.46rem] uppercase tracking-[0.18em] md:hidden"
          >
            Menú
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-[1180px] px-5 pb-16 pt-14 text-center lg:pt-20">
        <p className="font-sans text-[0.52rem] uppercase tracking-[0.3em] text-[#B08A3E]">
          Curaduría de entretenimiento · Colombia
        </p>
        <h1 className="mx-auto mt-6 max-w-5xl break-words font-serif text-[clamp(2.3rem,6vw,6rem)] font-medium leading-[0.98] tracking-[-0.035em]">
          El arte de <em className="font-normal text-[#B5522F]">no preocuparte</em> por tu entretenimiento.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-[#1B1512]/60">
          Netflix, Disney+, Spotify y más, elegidos y acompañados por personas. Tú eliges qué ver; nosotros cuidamos
          el resto.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#"
            className="bg-[#1B1512] px-7 py-3.5 font-sans text-[0.5rem] uppercase tracking-[0.2em] text-[#F6F1E7] transition hover:bg-[#B5522F]"
          >
            Reservar mi plan
          </a>
          <a
            href="#"
            className="border-b border-[#1B1512]/30 pb-1 font-sans text-[0.5rem] uppercase tracking-[0.18em] transition hover:border-[#B5522F] hover:text-[#B5522F]"
          >
            Conocer la casa
          </a>
        </div>

        <div className="relative mt-12 overflow-hidden border border-[#1B1512]/12 bg-[#EDE5D8] p-4 sm:p-6">
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[9rem] tracking-[0.22em] text-[#1B1512]/[0.035] sm:text-[13rem]">
            NØVIX
          </span>
          <div className="relative grid gap-3 sm:grid-cols-3">
            {PRODUCTS.slice(0, 3).map((product, index) => (
              <div
                key={product.name}
                className={`border border-[#1B1512]/12 bg-[#F6F1E7] p-4 text-left ${
                  index === 1 ? "sm:translate-y-3" : ""
                }`}
              >
                <div className="flex items-center justify-between font-sans text-[0.42rem] uppercase tracking-[0.18em] text-[#1B1512]/35">
                  <span>Selección 0{index + 1}</span>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: product.color, filter: "saturate(0.6)" }} />
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full font-serif text-sm"
                    style={{ background: product.color, color: product.text, filter: "saturate(0.6) brightness(0.95)" }}
                  >
                    {product.mark}
                  </span>
                  <span className="font-serif text-[1.2rem]">{product.name}</span>
                </div>
                <div className="mt-2 font-sans text-[0.5rem] uppercase tracking-[0.14em] text-[#1B1512]/40">{product.note}</div>
                <div className="mt-5 border-t border-[#1B1512]/10 pt-2 font-serif text-[0.85rem] text-[#1B1512]/65">
                  {product.price}
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 right-4 hidden h-20 w-20 items-center justify-center rounded-full border border-[#B08A3E]/60 bg-[#F6F1E7]/90 text-center sm:flex">
            <div>
              <div className="font-serif text-lg text-[#B08A3E]">Ø</div>
              <div className="font-sans text-[0.34rem] uppercase leading-tight tracking-[0.14em] text-[#B08A3E]">
                Casa
                <br />
                NØVIX
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 font-sans text-[0.44rem] uppercase tracking-[0.2em] text-[#1B1512]/35">
          Selección de la casa · 2026
        </p>
      </section>

      <div className="border-y border-[#1B1512]/12">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 py-4 text-center font-sans text-[0.46rem] uppercase tracking-[0.18em] text-[#1B1512]/45">
          {TRUST.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1100px] px-5 py-16 lg:py-24">
        <div className="text-center">
          <p className="font-sans text-[0.5rem] uppercase tracking-[0.28em] text-[#B08A3E]">01 / La carta</p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.03em]">
            Tres formas de quedarte.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[0.82rem] leading-relaxed text-[#1B1512]/50">
            Sin permanencia, sin letra pequeña. Elige el tiempo y nosotros nos encargamos de la activación.
          </p>
        </div>

        <div className="mt-10 border-t border-[#1B1512]/15">
          {PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className="grid items-center gap-3 border-b border-[#1B1512]/15 py-6 md:grid-cols-[0.55fr_1fr_0.45fr_auto] md:gap-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-[1.7rem] leading-none">{plan.name}</span>
                {index === 1 && (
                  <span className="font-sans text-[0.4rem] uppercase tracking-[0.18em] text-[#B08A3E]">El más elegido</span>
                )}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 font-sans text-[0.55rem] uppercase tracking-[0.12em] text-[#1B1512]/45">
                {plan.perks.map((perk) => (
                  <span key={perk}>{perk}</span>
                ))}
              </div>
              <div className="font-serif text-[1.6rem] leading-none text-[#1B1512]/80">{plan.price}</div>
              <a
                href="#"
                className="justify-self-start border-b border-[#B5522F]/40 pb-1 font-sans text-[0.48rem] uppercase tracking-[0.16em] text-[#B5522F] transition hover:border-[#B5522F] md:justify-self-end"
              >
                Elegir →
              </a>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-sans text-[0.44rem] uppercase tracking-[0.18em] text-[#1B1512]/35">
          Todos los planes incluyen activación y acompañamiento
        </p>
      </section>

      <section className="mx-auto max-w-[1100px] px-5 pb-16 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1B1512]/15 pb-4">
          <div>
            <p className="font-sans text-[0.5rem] uppercase tracking-[0.28em] text-[#B08A3E]">02 / La selección</p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.03em]">
              Plataformas que cuidamos.
            </h2>
          </div>
          <a
            href="#"
            className="border-b border-[#1B1512]/25 pb-1 font-sans text-[0.48rem] uppercase tracking-[0.16em] text-[#1B1512]/55 transition hover:border-[#B5522F] hover:text-[#B5522F]"
          >
            Ver toda la selección →
          </a>
        </div>

        <div className="grid gap-x-12 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <a key={product.name} href="#" className="group flex items-center justify-between gap-4 border-b border-[#1B1512]/12 py-4">
              <div className="flex items-center gap-4">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full font-serif text-sm"
                  style={{ background: product.color, color: product.text, filter: "saturate(0.6) brightness(0.95)" }}
                >
                  {product.mark}
                </span>
                <div>
                  <div className="font-serif text-[1.2rem] leading-tight">{product.name}</div>
                  <div className="font-sans text-[0.48rem] uppercase tracking-[0.16em] text-[#1B1512]/40">{product.note}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-serif text-[0.85rem] text-[#1B1512]/65">{product.price}</div>
                <div className="font-sans text-[0.42rem] uppercase tracking-[0.16em] text-[#B5522F] opacity-0 transition group-hover:opacity-100">
                  Ver →
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#1B1512] text-[#F6F1E7]">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="relative flex h-[400px] items-center justify-center">
            <div className="pointer-events-none absolute h-72 w-72 rounded-full border border-[#C9A86A]/30" />
            <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-[#C9A86A]/20" />
            <div
              className="relative"
              style={{ filter: "sepia(0.28) saturate(0.68) contrast(0.95)" }}
            >
              <MascotSignal className="h-[320px] w-auto" label="NØVA, mascota de NØVIX" />
            </div>
            <span className="absolute bottom-2 left-2 font-sans text-[0.42rem] uppercase tracking-[0.2em] text-[#C9A86A]">
              NØVA · La mensajera
            </span>
          </div>

          <div>
            <p className="font-sans text-[0.5rem] uppercase tracking-[0.28em] text-[#C9A86A]">04 / La casa</p>
            <h2 className="mt-3 font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] font-medium leading-[0.96] tracking-[-0.035em]">
              No vendemos suscripciones.
              <br />
              <em className="font-normal text-[#C9A86A]">Cuidamos tu tiempo.</em>
            </h2>
            <p className="mt-6 max-w-xl text-[0.92rem] leading-relaxed text-[#F6F1E7]/60">
              NØVIX nació para quitarle ruido a las suscripciones: un equipo pequeño, un proceso claro y una persona
              que responde. NØVA es nuestra mensajera; tú solo eliges qué ver.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { n: "01", title: "Sin cuentas compartidas", text: "Activamos sobre tu cuenta, con tu permiso." },
                { n: "02", title: "Sin letra pequeña", text: "Precio, duración y condiciones antes de pagar." },
              ].map((item) => (
                <div key={item.n} className="border-t border-[#F6F1E7]/15 pt-4">
                  <p className="font-serif text-[1.6rem] leading-none text-[#C9A86A]">{item.n}</p>
                  <p className="mt-2 font-sans text-[0.6rem] uppercase tracking-[0.12em] text-[#F6F1E7]/80">{item.title}</p>
                  <p className="mt-1 text-[0.74rem] leading-relaxed text-[#F6F1E7]/45">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-serif text-[1.3rem] italic text-[#F6F1E7]/80">“La señal llega. Tú eliges qué ver.”</p>
            <p className="mt-2 font-sans text-[0.44rem] uppercase tracking-[0.2em] text-[#F6F1E7]/40">Equipo NØVIX</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C9A86A]/25 bg-[#1B1512] text-[#F6F1E7]">
        <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 md:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr] lg:px-8">
          <div>
            <div className="font-serif text-[1.4rem] tracking-[0.16em]">NØVIX</div>
            <div className="mt-1 font-sans text-[0.4rem] uppercase tracking-[0.36em] text-[#C9A86A]">Digital store</div>
            <p className="mt-4 max-w-xs text-[0.72rem] leading-relaxed text-[#F6F1E7]/45">
              Entretenimiento con señal humana. Curado, activado y acompañado por personas.
            </p>
          </div>
          <div>
            <p className="font-sans text-[0.42rem] uppercase tracking-[0.2em] text-[#C9A86A]">Tienda</p>
            <div className="mt-3 space-y-2 text-[0.72rem] text-[#F6F1E7]/55">
              {NAV.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="font-sans text-[0.42rem] uppercase tracking-[0.2em] text-[#C9A86A]">Contacto</p>
            <div className="mt-3 space-y-2 text-[0.72rem] text-[#F6F1E7]/55">
              <p>WhatsApp</p>
              <p>hola@novix.co</p>
              <p>Bogotá, Colombia</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <p className="font-serif text-[0.95rem] italic text-[#F6F1E7]/60">“La señal llega. Tú eliges qué ver.”</p>
            <p className="font-sans text-[0.4rem] uppercase tracking-[0.18em] text-[#F6F1E7]/30">
              © 2026 NØVIX · Edición 02
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
