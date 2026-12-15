import type { Metadata } from "next";
import Link from "next/link";
import { CalaveraArt, MascotStoreMock, type CalaveraVariant } from "@/components/brand/MascotCalaveraVariants";

export const metadata: Metadata = {
  title: "NØVA — cuatro propuestas",
  robots: { index: false, follow: false },
};

type Proposal = {
  n: string;
  key: CalaveraVariant;
  title: string;
  tagline: string;
  desc: string;
  bullets: string[];
  effort: string;
  impact: string;
};

const PROPOSALS: Proposal[] = [
  {
    n: "01",
    key: "polish",
    title: "Calavera 2.0",
    tagline: "La misma, bien ejecutada",
    desc: "Pulido de anatomía, mano y props. La Ø vuelve al lente derecho y el personaje se separa del póster para poder usarlo en cualquier parte.",
    bullets: [
      "Cráneo, mandíbula y orejas corregidos",
      "Mano de hueso limpia y cassette legible",
      "SVG transparente + avatar de cabeza",
    ],
    effort: "Medio-alto",
    impact: "Alto",
  },
  {
    n: "02",
    key: "neon",
    title: "Calavera Neón",
    tagline: "La señal vuelve",
    desc: "La misma calavera, pero con el lenguaje de la casa: magenta, cian, ojo Ø encendido, cassette holográfico y ciudad de fondo.",
    bullets: [
      "Ojo Ø con glow y lentes de neón",
      "Cassette holográfico + luces volumétricas",
      "Variante duotono para secciones editoriales",
    ],
    effort: "Medio-alto",
    impact: "Alto",
  },
  {
    n: "03",
    key: "volume",
    title: "Calavera Volumen",
    tagline: "Pixar / Arcane",
    desc: "El mismo diseño, pintado con volumen: luz clave, rim light, sombras suaves, textura de hueso y profundidad atmosférica.",
    bullets: [
      "Sombras, rim light y bounce light",
      "Textura de hueso y tela, sin halftone",
      "Base para turnaround frente / 3-4 / perfil",
    ],
    effort: "Alto",
    impact: "Alto",
  },
  {
    n: "04",
    key: "store",
    title: "Calavera en la tienda",
    tagline: "Que ya viva ahí",
    desc: "La mejor versión de la calavera puesta en contexto: sección de marca, hero, 404 y checkout, con globo de diálogo y sellos.",
    bullets: [
      "Reemplaza la mascota vieja en la home",
      "Duotono + color según la sección",
      "Cambio visible sin rehacer el personaje",
    ],
    effort: "Medio",
    impact: "Inmediato",
  },
];

export default function PropuestasPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9A441]/25 pb-5">
        <Link
          href="/preview/mascota"
          className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#F3EAD8]/55 transition hover:text-[#F3EAD8]"
        >
          ← Volver a la mascota
        </Link>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#D9A441]">
          NØVIX · NØVA / Calavera · Propuestas
        </span>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#35E0F0]">
            Cuatro caminos
          </p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.2rem,7.5vw,7rem)] font-black leading-[0.82] tracking-[-0.06em]">
            La misma calavera.
            <br />
            <span className="bg-gradient-to-r from-[#E8C27A] via-[#F6E3B4] to-[#C08A2E] bg-clip-text text-transparent">
              <em>Cuatro decisiones.</em>
            </span>
          </h1>
        </div>
        <div className="border-l border-[#D9A441]/30 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#F3EAD8]/60">
            Cada tarjeta es una dirección completa, no un filtro. Míralas al mismo tamaño y elige la
            que quieras que ejecute: la 01 pule lo que ya hay, la 02 la vuelve neón, la 03 la pinta con
            volumen y la 04 la pone ya en la tienda.
          </p>
          <p className="nvx-hand mt-6 text-2xl text-[#E8C27A]">elige con los ojos, no con la cabeza.</p>
        </div>
      </section>

      <nav className="mt-8 flex flex-wrap gap-2">
        {PROPOSALS.map((p) => (
          <a
            key={p.n}
            href={`#p${p.n}`}
            className="group inline-flex items-baseline gap-2 border border-[#D9A441]/25 px-3 py-2 transition hover:border-[#D9A441]/70"
          >
            <span className="font-mono text-[0.5rem] tracking-[0.18em] text-[#D9A441]">{p.n}</span>
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#F3EAD8]/55 group-hover:text-[#F3EAD8]">
              {p.title}
            </span>
          </a>
        ))}
      </nav>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        {PROPOSALS.map((p) => (
          <article
            key={p.n}
            id={`p${p.n}`}
            className="group scroll-mt-24 overflow-hidden border border-[#D9A441]/25 bg-[#070707] transition hover:border-[#D9A441]/60"
          >
            <div className="relative flex h-[420px] items-center justify-center overflow-hidden bg-[#070707]">
              <span className="pointer-events-none absolute -left-1 top-1 font-mono text-[7rem] leading-none tracking-[-0.08em] text-[#D9A441]/10">
                {p.n}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 h-2 w-2 rounded-full bg-[#35E0F0]/70" />
              {p.key === "store" ? (
                <MascotStoreMock className="relative z-10 w-full max-w-[520px] px-4" />
              ) : (
                <CalaveraArt
                  variant={p.key}
                  label={`NØVA, propuesta ${p.n}: ${p.title}`}
                  className="relative z-10 h-full w-auto max-w-full"
                />
              )}
            </div>

            <div className="border-t border-[#D9A441]/20 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[0.5rem] tracking-[0.2em] text-[#D9A441]">{p.n}</span>
                  <h2 className="ed-serif text-[1.5rem] font-semibold leading-none text-[#F3EAD8]">
                    {p.title}
                  </h2>
                </div>
                <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#F3EAD8]/35">
                  {p.tagline}
                </span>
              </div>

              <p className="mt-3 text-[0.8rem] leading-relaxed text-[#F3EAD8]/60">{p.desc}</p>

              <ul className="mt-4 space-y-1.5">
                {p.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-[0.72rem] leading-relaxed text-[#F3EAD8]/50">
                    <span className="mt-[0.35rem] h-1 w-1 shrink-0 rounded-full bg-[#35E0F0]" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="border border-[#D9A441]/30 px-2.5 py-1 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-[#D9A441]">
                  Esfuerzo · {p.effort}
                </span>
                <span className="border border-[#D9A441]/30 px-2.5 py-1 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-[#D9A441]">
                  Impacto · {p.impact}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <footer className="mt-10 border-t border-[#D9A441]/25 pt-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#35E0F0]">
              Recomendación
            </p>
            <p className="ed-serif mt-2 text-[1.7rem] font-semibold leading-tight text-[#F3EAD8]">
              01 + 04: pulirla y llevarla a la home.
            </p>
            <p className="mt-2 max-w-xl text-[0.8rem] leading-relaxed text-[#F3EAD8]/55">
              Si quieres el salto de estilo, la 02. Si quieres el render premium, la 03. La 04 se puede
              hacer con cualquiera de las otras tres.
            </p>
          </div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#D9A441]">
            Dime 01 · 02 · 03 · 04
          </p>
        </div>
      </footer>
    </main>
  );
}
