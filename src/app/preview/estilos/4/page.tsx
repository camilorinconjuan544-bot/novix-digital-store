import Link from "next/link";
import { NAV, PLANS, PRODUCTS, TRUST } from "../data";

const ASCII_FOX = `       /\\       /\\
      /  \\_____/  \\
     /   Ø     Ø   \\
    |       ___     |
     \\     /   \\   /
      \\___/     \\_/`;

export default function TerminalDirectionPage() {
  return (
    <main className="est-scanlines min-h-screen bg-[#050505] font-mono text-[#F2F2F2]">
      <div className="border-b border-white/10 bg-[#0A0A0A]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-2 text-[0.44rem] uppercase tracking-[0.16em] text-white/35 lg:px-8">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF00]" />
            Signal: online
          </span>
          <span className="hidden sm:block">Node: BOG-01</span>
          <span className="hidden sm:block">Latency: 0ms</span>
          <span>User: human</span>
        </div>
      </div>

      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 lg:px-8">
          <Link href="/preview/estilos" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center border border-[#C6FF00]/40 text-[0.65rem] text-[#C6FF00]">
              Ø
            </span>
            <span className="text-[1.15rem] font-bold tracking-[-0.04em]">
              NØVIX<span className="est-blink text-[#C6FF00]">_</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            {NAV.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[0.46rem] uppercase tracking-[0.12em] text-white/45 transition hover:text-[#C6FF00]"
              >
                [{item.toLowerCase()}]
              </a>
            ))}
          </nav>
          <a
            href="#"
            className="border border-[#C6FF00]/50 px-3 py-1.5 text-[0.46rem] uppercase tracking-[0.14em] text-[#C6FF00] transition hover:bg-[#C6FF00] hover:text-[#050505]"
          >
            [ whatsapp ]
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1280px] items-start gap-6 px-5 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-16">
        <div className="border border-white/15 bg-[#0A0A0A]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
            <span>NØVIX://terminal</span>
            <span className="flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF00]" />
            </span>
          </div>
          <div className="p-5 sm:p-7">
            <div className="text-[0.48rem] uppercase tracking-[0.14em] text-white/35">
              <span className="text-[#C6FF00]">&gt;</span> novix --start
            </div>
            <h1 className="mt-5 break-words text-[clamp(2rem,5vw,4.6rem)] font-bold uppercase leading-[0.95] tracking-[-0.06em]">
              Entretenimiento
              <br />
              <span className="text-[#C6FF00]">sin ruido.</span>
            </h1>
            <p className="mt-5 max-w-[36rem] text-[0.66rem] uppercase leading-relaxed tracking-[0.06em] text-white/50">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe los pasos por
              WhatsApp. Sin contraseñas. Sin letra pequeña.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#"
                className="bg-[#C6FF00] px-4 py-2.5 text-[0.48rem] uppercase tracking-[0.14em] text-[#050505] transition hover:bg-[#F2F2F2]"
              >
                [ sintonizar plan ]
              </a>
              <a
                href="#"
                className="border border-white/25 px-4 py-2.5 text-[0.48rem] uppercase tracking-[0.14em] text-white/65 transition hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                [ ver catálogo ]
              </a>
            </div>
            <div className="mt-7 border-t border-white/10 pt-4 text-[0.46rem] uppercase leading-relaxed tracking-[0.1em] text-white/35">
              <div className="flex justify-between">
                <span>&gt; status --trust</span>
                <span className="text-[#C6FF00]">ok</span>
              </div>
              {TRUST.map((item) => (
                <div key={item} className="mt-1 flex justify-between gap-3">
                  <span>{item}</span>
                  <span className="text-[#C6FF00]">ok</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-[#C6FF00]/30 bg-[#0A0A0A]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
            <span>mascota.txt</span>
            <span className="text-[#C6FF00]">active</span>
          </div>
          <div className="p-5">
            <div className="text-[0.44rem] uppercase tracking-[0.14em] text-white/30">
              <span className="text-[#C6FF00]">&gt;</span> cat mascota.txt
            </div>
            <pre className="mt-5 overflow-x-auto text-[0.72rem] leading-[1.15] text-[#C6FF00] sm:text-[0.9rem]">
              {ASCII_FOX}
            </pre>
            <div className="mt-5 border-t border-white/10 pt-3 text-[0.44rem] uppercase leading-relaxed tracking-[0.12em] text-white/35">
              <div className="flex justify-between">
                <span>nøva / v2.6</span>
                <span className="text-[#C6FF00]">signal 80%</span>
              </div>
              <div className="mt-2 flex gap-0.5">
                {Array.from({ length: 20 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-2 flex-1"
                    style={{ background: index < 16 ? "#C6FF00" : "rgba(255,255,255,0.12)" }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between">
                <span>human: yes</span>
                <span>noise: 0</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-2.5">
        <div className="est-marquee flex w-max items-center gap-6 text-[0.5rem] uppercase tracking-[0.18em] text-white/45">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-6">
              {PRODUCTS.map((product) => (
                <span key={`${half}-${product.name}`} className="flex items-center gap-6">
                  {product.name}
                  <span className="text-[#C6FF00]">{"//"}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-[0.46rem] uppercase tracking-[0.16em] text-[#C6FF00]">$ list --plans</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.6vw,3rem)] font-bold uppercase leading-none tracking-[-0.04em]">
              Planes disponibles.
            </h2>
          </div>
          <p className="text-[0.42rem] uppercase tracking-[0.14em] text-white/30">03 packages · pago único</p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative border bg-[#0A0A0A] p-5 ${
                index === 1 ? "border-[#C6FF00]/60" : "border-white/15"
              }`}
            >
              {index === 1 && (
                <span className="absolute -top-2 left-4 bg-[#C6FF00] px-2 py-0.5 text-[0.38rem] uppercase tracking-[0.14em] text-[#050505]">
                  recommended
                </span>
              )}
              <div className="flex items-center justify-between text-[0.42rem] uppercase tracking-[0.14em] text-white/30">
                <span>pkg_0{index + 1}</span>
                <span className="text-[#C6FF00]">active</span>
              </div>
              <div className="mt-6 text-[1.3rem] font-bold uppercase">{plan.name}</div>
              <div className={`mt-2 text-[2.2rem] font-bold leading-none ${index === 1 ? "text-[#C6FF00]" : ""}`}>
                {plan.price}
              </div>
              <div className="mt-1 text-[0.42rem] uppercase tracking-[0.14em] text-white/30">COP / periodo</div>
              <div className="mt-5 border-t border-white/10 pt-3 text-[0.48rem] uppercase leading-relaxed tracking-[0.08em] text-white/50">
                {plan.perks.map((perk) => (
                  <div key={perk} className="flex gap-2">
                    <span className="text-[#C6FF00]">+</span>
                    {perk}
                  </div>
                ))}
              </div>
              <a
                href="#"
                className={`mt-6 block border px-3 py-2.5 text-center text-[0.46rem] uppercase tracking-[0.14em] transition ${
                  index === 1
                    ? "border-[#C6FF00] bg-[#C6FF00] text-[#050505] hover:bg-[#F2F2F2]"
                    : "border-white/25 text-white/65 hover:border-[#C6FF00] hover:text-[#C6FF00]"
                }`}
              >
                [ seleccionar ]
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-14 lg:px-8 lg:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
          <div>
            <p className="text-[0.46rem] uppercase tracking-[0.16em] text-[#C6FF00]">$ query --available</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.6vw,3rem)] font-bold uppercase leading-none tracking-[-0.04em]">
              Señales en stock.
            </h2>
          </div>
          <a href="#" className="text-[0.46rem] uppercase tracking-[0.14em] text-[#C6FF00] hover:text-white">
            [ ver todo ]
          </a>
        </div>

        <div className="border border-white/15">
          <div className="grid grid-cols-[0.35fr_1.4fr_1fr] gap-3 border-b border-white/10 bg-[#0A0A0A] px-4 py-2 text-[0.4rem] uppercase tracking-[0.14em] text-white/30 md:grid-cols-[0.35fr_1.5fr_1fr_0.7fr_0.55fr]">
            <span>id</span>
            <span>plataforma</span>
            <span>desde</span>
            <span className="hidden md:block">status</span>
            <span className="hidden text-right md:block">accion</span>
          </div>
          {PRODUCTS.map((product, index) => (
            <div
              key={product.name}
              className="grid grid-cols-[0.35fr_1.4fr_1fr] items-center gap-3 border-b border-white/10 px-4 py-3 text-[0.5rem] uppercase tracking-[0.06em] transition last:border-b-0 hover:bg-white/[0.04] md:grid-cols-[0.35fr_1.5fr_1fr_0.7fr_0.55fr]"
            >
              <span className="text-white/30">0{index + 1}</span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0" style={{ background: product.color }} />
                {product.name}
              </span>
              <span className="flex items-center justify-between gap-2 text-white/45">
                {product.price}
                <a href="#" className="text-[#C6FF00] md:hidden">
                  [+]
                </a>
              </span>
              <span className="hidden text-[#C6FF00] md:block">ok</span>
              <a href="#" className="hidden text-right text-white/45 transition hover:text-[#C6FF00] md:block">
                [ add ]
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0A0A]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div>
            <div className="text-[0.46rem] uppercase tracking-[0.14em] text-white/30">
              <span className="text-[#C6FF00]">&gt;</span> cat manifiesto.txt
            </div>
            <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,3.2rem)] font-bold uppercase leading-[0.96] tracking-[-0.05em]">
              No somos un marketplace.
              <br />
              <span className="text-[#C6FF00]">Somos la señal.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[0.62rem] uppercase leading-relaxed tracking-[0.06em] text-white/45">
              NØVIX nació para quitarle ruido a las suscripciones: un equipo pequeño, un proceso claro y una persona
              que responde. NØVA es nuestra mensajera; tú solo eliges qué ver.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { n: "01", title: "Sin cuentas compartidas", text: "Activamos sobre tu cuenta, con tu permiso." },
                { n: "02", title: "Sin letra pequeña", text: "Precio, duración y condiciones antes de pagar." },
              ].map((item) => (
                <div key={item.n} className="border border-white/15 p-3">
                  <div className="text-[0.9rem] font-bold text-[#C6FF00]">{item.n}</div>
                  <div className="mt-1 text-[0.5rem] uppercase tracking-[0.08em] text-white/75">{item.title}</div>
                  <div className="mt-1 text-[0.46rem] uppercase leading-relaxed tracking-[0.06em] text-white/35">
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 text-[0.5rem] uppercase tracking-[0.1em] text-white/40">
              &gt; quote: &quot;La señal llega. Tú eliges qué ver.&quot;
            </div>
          </div>

          <div className="border border-[#C6FF00]/30 bg-[#050505] p-4">
            <div className="flex items-center justify-between text-[0.4rem] uppercase tracking-[0.14em] text-white/30">
              <span>nøva / ascii</span>
              <span className="text-[#C6FF00]">active</span>
            </div>
            <pre className="mt-5 overflow-x-auto text-[0.65rem] leading-[1.15] text-[#C6FF00] sm:text-[0.8rem]">
              {ASCII_FOX}
            </pre>
            <div className="mt-5 border-t border-white/10 pt-3 text-[0.42rem] uppercase leading-relaxed tracking-[0.12em] text-white/35">
              <div className="flex justify-between">
                <span>signal: 80%</span>
                <span className="text-[#C6FF00]">human: yes</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>noise: 0</span>
                <span>uptime: 99.9%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#050505]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr] lg:px-8">
          <div>
            <div className="text-[1.1rem] font-bold tracking-[-0.04em]">
              NØVIX<span className="est-blink text-[#C6FF00]">_</span>
            </div>
            <p className="mt-3 max-w-xs text-[0.48rem] uppercase leading-relaxed tracking-[0.08em] text-white/35">
              Entretenimiento con señal humana. Curado, activado y acompañado por personas.
            </p>
          </div>
          <div>
            <p className="text-[0.4rem] uppercase tracking-[0.16em] text-[#C6FF00]">[ tienda ]</p>
            <div className="mt-3 space-y-2 text-[0.5rem] uppercase tracking-[0.06em] text-white/45">
              {NAV.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[0.4rem] uppercase tracking-[0.16em] text-[#C6FF00]">[ contacto ]</p>
            <div className="mt-3 space-y-2 text-[0.5rem] uppercase tracking-[0.06em] text-white/45">
              <p>WhatsApp</p>
              <p>hola@novix.co</p>
              <p>Bogotá, Colombia</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <p className="text-[0.48rem] uppercase leading-relaxed tracking-[0.08em] text-white/40">
              &quot;La señal llega. Tú eliges qué ver.&quot;
            </p>
            <p className="text-[0.4rem] uppercase tracking-[0.14em] text-white/25">© 2026 NØVIX · EOF</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
