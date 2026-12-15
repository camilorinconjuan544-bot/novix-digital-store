import Link from "next/link";
import {
  AuroraLogo,
  CineLogo,
  CromoLogo,
  MuseoLogo,
  PixelLogo,
  SolarLogo,
  TropicoLogo,
  ViniloLogo,
} from "./ronda2";

const palette = (colors: string[]) => (
  <span className="flex items-center gap-1.5">
    {colors.map((color) => (
      <span key={color} className="h-2.5 w-2.5 rounded-full border border-current/20" style={{ background: color }} />
    ))}
  </span>
);

export default function EstilosIndexPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0C] text-[#F2F2F2]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-white/25 font-mono text-xs">Ø</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em]">NØVIX / LAB</span>
          </div>
          <Link
            href="/"
            className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-white/55 transition hover:text-white"
          >
            ← Volver a la app
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-[1240px] px-5 pb-10 pt-14">
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-white/40">Direcciones · Edición 03</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.9] tracking-[-0.03em]">
          Cuatro formas de ser NØVIX.
        </h1>
        <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-white/55">
          Cada dirección cambia logo, paleta, tipografía, home, planes, catálogo y mascota. Ábrelas, compáralas y dime
          cuál quieres que aplique a toda la app.
        </p>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-5 px-5 pb-20 lg:grid-cols-2">
        <Link
          href="/preview/estilos/1"
          className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-[#14110F]/15 bg-[#F4EFE4] p-7 text-[#14110F] transition duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#14110F]/50">
            <span>01 / Editorial</span>
            <span>Señal impresa</span>
          </div>
          <div className="my-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#14110F] font-serif text-xl font-bold">
                Ø
              </span>
              <span className="font-serif text-[2.4rem] font-bold leading-none tracking-[-0.06em]">NØVIX</span>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-2">
              {["#E50914", "#113CCF", "#002BE7", "#1DB954"].map((color, index) => (
                <span key={color} className="h-10 border border-[#14110F]/15" style={{ background: color }}>
                  <span className="flex h-full items-center justify-center font-mono text-[0.45rem] text-white/80">
                    0{index + 1}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-[#14110F]/65">
              Papel hueso, serif de alto contraste, azul señal y sellos de emisión. Una tienda con aire de revista y
              radio de madrugada.
            </p>
            <div className="mt-5 flex items-center justify-between">
              {palette(["#F4EFE4", "#14110F", "#1F3BE8", "#C8552F", "#E9A23B"])}
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]">Ver dirección →</span>
            </div>
          </div>
        </Link>

        <Link
          href="/preview/estilos/2"
          className="est-grid group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-[#00E5FF]/30 bg-[#06060A] p-7 text-[#F2F2F2] transition duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em] text-white/45">
            <span>02 / Frecuencia</span>
            <span className="text-[#00E5FF]">On air</span>
          </div>
          <div className="my-8">
            <div className="flex items-end gap-2">
              <span className="font-display text-[2.8rem] leading-none tracking-[-0.02em]">
                N<span className="text-[#00E5FF]">Ø</span>VIX
              </span>
              <span className="mb-1 h-8 w-1 bg-[#D8FF3E]" />
              <span className="mb-1 h-5 w-1 bg-[#FF2E8B]" />
              <span className="mb-1 h-10 w-1 bg-[#00E5FF]" />
            </div>
            <div className="mt-6 flex gap-2 font-mono text-[0.45rem] uppercase tracking-[0.16em]">
              {["Netflix", "Disney+", "Max", "Spotify"].map((name) => (
                <span key={name} className="border border-white/15 px-2 py-1 text-white/55">
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-white/55">
              Negro de estudio, cian eléctrico, ácido y magenta. Anton, glow y telemetría para una tienda que se siente
              transmisión nocturna.
            </p>
            <div className="mt-5 flex items-center justify-between">
              {palette(["#06060A", "#00E5FF", "#D8FF3E", "#FF2E8B", "#7A5CFF"])}
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-[#00E5FF]">Ver dirección →</span>
            </div>
          </div>
        </Link>

        <Link
          href="/preview/estilos/3"
          className="est-grain group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-[#1B1512]/15 bg-[#F6F1E7] p-7 text-[#1B1512] transition duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#1B1512]/45">
            <span>03 / Casa</span>
            <span>Lujo silencioso</span>
          </div>
          <div className="my-8 text-center">
            <div className="font-serif text-[0.55rem] uppercase tracking-[0.4em] text-[#B08A3E]">Digital store</div>
            <div className="mt-2 font-serif text-[2.7rem] leading-none tracking-[0.12em]">NØVIX</div>
            <div className="mx-auto mt-5 h-px w-24 bg-[#1B1512]/25" />
            <div className="mt-5 flex items-center justify-center gap-2 font-serif text-[0.72rem] italic text-[#1B1512]/55">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B5522F]" />
              Curaduría de entretenimiento
              <span className="h-1.5 w-1.5 rounded-full bg-[#B5522F]" />
            </div>
          </div>
          <div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-[#1B1512]/60">
              Marfil, espresso, terracota y latón. Mucho aire, líneas finas y una serif que susurra. Una casa de
              suscripciones, no un bazar.
            </p>
            <div className="mt-5 flex items-center justify-between">
              {palette(["#F6F1E7", "#1B1512", "#B5522F", "#6B7A5E", "#B08A3E"])}
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]">Ver dirección →</span>
            </div>
          </div>
        </Link>

        <Link
          href="/preview/estilos/4"
          className="est-scanlines group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-[#C6FF00]/25 bg-[#050505] p-7 font-mono text-[#F2F2F2] transition duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between text-[0.5rem] uppercase tracking-[0.18em] text-white/40">
            <span>04 / Terminal</span>
            <span className="text-[#C6FF00]">Signal online</span>
          </div>
          <div className="my-8">
            <div className="text-[0.55rem] uppercase tracking-[0.16em] text-white/35">&gt; whoami</div>
            <div className="mt-2 text-[2.4rem] font-bold leading-none tracking-[-0.04em]">
              NØVIX<span className="est-blink text-[#C6FF00]">_</span>
            </div>
            <div className="mt-6 border border-white/15 p-3 text-[0.5rem] uppercase leading-relaxed tracking-[0.12em] text-white/50">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>netflix</span>
                <span className="text-[#C6FF00]">ok</span>
              </div>
              <div className="flex justify-between border-b border-white/10 py-2">
                <span>disney+</span>
                <span className="text-[#C6FF00]">ok</span>
              </div>
              <div className="flex justify-between pt-2">
                <span>spotify</span>
                <span className="text-[#C6FF00]">ok</span>
              </div>
            </div>
          </div>
          <div>
            <p className="max-w-sm text-[0.76rem] leading-relaxed text-white/50">
              Monocromo, monoespaciado, tablas y ASCII. Sin adornos: la tienda como un sistema que funciona. Lima
              eléctrica como única señal.
            </p>
            <div className="mt-5 flex items-center justify-between">
              {palette(["#050505", "#F2F2F2", "#C6FF00", "#8A8A8A"])}
              <span className="text-[0.52rem] uppercase tracking-[0.16em] text-[#C6FF00]">Ver dirección →</span>
            </div>
          </div>
        </Link>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-20">
        <div className="border-t border-white/10 pt-10">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-white/40">Ronda 2 · Edición 04</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.92] tracking-[-0.03em]">
            Cuatro ideas nuevas de color y logo.
          </h2>
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-white/55">
            Cine, museo, pixel y vinilo. Cada una cambia paleta, logo y carácter; la estructura se mantiene para que
            compares de igual a igual.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Link
            href="/preview/estilos/5"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#080812", borderColor: "#2A2740", color: "#F5EFE6" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#A7A3B8" }}
            >
              <span>05 / Cine</span>
              <span style={{ color: "#E11D48" }}>Sala abierta</span>
            </div>
            <div className="my-8">
              <CineLogo compact />
              <div className="mt-6">{palette(["#080812", "#E11D48", "#D4A24C", "#F5EFE6", "#7C6CF0"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#A7A3B8" }}>
                Sala de cine: fondo nocturno, telón rojo, proyector dorado y un logo de apertura con play.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#A7A3B8" }}>
                  Anton · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#E11D48" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/preview/estilos/6"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#0E1712", borderColor: "#2A3A30", color: "#EDE7DA" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#A6B3A6" }}
            >
              <span>06 / Museo</span>
              <span style={{ color: "#C6A15B" }}>Colección viva</span>
            </div>
            <div className="my-8">
              <MuseoLogo compact />
              <div className="mt-6">{palette(["#0E1712", "#C6A15B", "#EDE7DA", "#8FA68E", "#B5522F"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#A6B3A6" }}>
                Verde bosque, latón, hueso y salvia; un logo de sello serif para una tienda curada.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#A6B3A6" }}>
                  Serif · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#C6A15B" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/preview/estilos/7"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#EEF2FF", borderColor: "#C7D2FE", color: "#0F172A" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#475569" }}
            >
              <span>07 / Pixel</span>
              <span style={{ color: "#4F46E5" }}>Modo claro</span>
            </div>
            <div className="my-8">
              <PixelLogo compact />
              <div className="mt-6">{palette(["#EEF2FF", "#4F46E5", "#34D399", "#0F172A", "#FB7185"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#475569" }}>
                Índigo, menta y coral sobre papel; logo de bloques y sombras duras. La tienda como sistema.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#475569" }}>
                  Mono · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#4F46E5" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/preview/estilos/8"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#0F0F23", borderColor: "#312E81", color: "#F8FAFC" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#94A3B8" }}
            >
              <span>08 / Vinilo</span>
              <span style={{ color: "#22C55E" }}>Lado A</span>
            </div>
            <div className="my-8">
              <ViniloLogo compact />
              <div className="mt-6">{palette(["#0F0F23", "#22C55E", "#A78BFA", "#F8FAFC", "#F97316"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#94A3B8" }}>
                Índigo profundo, verde play y lavanda; logo de surco y una tienda que se siente como un disco.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#94A3B8" }}>
                  Anton · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#22C55E" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-20">
        <div className="border-t border-white/10 pt-10">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-white/40">Ronda 3 · Edición 05</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.92] tracking-[-0.03em]">
            Cuatro señales más.
          </h2>
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-white/55">
            Aurora, solar, trópico y cromo. Otra vuelta de tuerca al color y al logo, sin repetir las direcciones
            anteriores.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Link
            href="/preview/estilos/9"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#070B1A", borderColor: "rgba(255,255,255,0.14)", color: "#EAF2FF" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#9FB0C9" }}
            >
              <span>09 / Aurora</span>
              <span style={{ color: "#5EEAD4" }}>Glass</span>
            </div>
            <div className="my-8">
              <AuroraLogo compact />
              <div className="mt-6">{palette(["#070B1A", "#5EEAD4", "#8B5CF6", "#EAF2FF", "#FBBF24"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#9FB0C9" }}>
                Aurora verde, violeta y oro sobre noche; glass, orbes y una señal que se siente viva.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#9FB0C9" }}>
                  Anton · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#5EEAD4" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/preview/estilos/10"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#F4EBDD", borderColor: "#14110D", color: "#14110D", boxShadow: "8px 8px 0 #14110D" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#5B5145" }}
            >
              <span>10 / Solar</span>
              <span style={{ color: "#FF4D00" }}>Plena luz</span>
            </div>
            <div className="my-8">
              <SolarLogo compact />
              <div className="mt-6">{palette(["#F4EBDD", "#FF4D00", "#1D4ED8", "#14110D", "#FFD23F"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#5B5145" }}>
                Crema, naranja, cobalto y amarillo; brutalismo cálido, sombras duras y energía de cartel.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#5B5145" }}>
                  Anton · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#FF4D00" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/preview/estilos/11"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#FFF4E0", borderColor: "#FFC98B", color: "#082F49" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#3B5F75" }}
            >
              <span>11 / Trópico</span>
              <span style={{ color: "#FF5A5F" }}>Caribe</span>
            </div>
            <div className="my-8">
              <TropicoLogo compact />
              <div className="mt-6">{palette(["#FFF4E0", "#0057FF", "#FF5A5F", "#00A878", "#FFB703"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#3B5F75" }}>
                Arena, cobalto, coral y palma; sol, olas y una tienda cercana con sabor local.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#3B5F75" }}>
                  Anton · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#FF5A5F" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/preview/estilos/12"
            className="group flex min-h-[340px] flex-col justify-between border p-7 transition duration-300 hover:-translate-y-1"
            style={{ background: "#E6E8EE", borderColor: "#A1A1AA", color: "#0A0A0A" }}
          >
            <div
              className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.18em]"
              style={{ color: "#52525B" }}
            >
              <span>12 / Cromo</span>
              <span style={{ color: "#7C3AED" }}>Y2K</span>
            </div>
            <div className="my-8">
              <CromoLogo compact />
              <div className="mt-6">{palette(["#E6E8EE", "#7C3AED", "#06B6D4", "#0A0A0A", "#F472B6"])}</div>
            </div>
            <div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed" style={{ color: "#52525B" }}>
                Plata, violeta, cian y rosa; esfera cromada, brillo Y2K y una tienda que se ve como el futuro.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em]" style={{ color: "#52525B" }}>
                  Anton italic · Manrope · Mono
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]" style={{ color: "#7C3AED" }}>
                  Ver dirección →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
