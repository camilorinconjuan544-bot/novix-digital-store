"use client";

import type { ReactElement, ReactNode } from "react";
import Link from "next/link";
import { Logo, Wordmark } from "@/components/brand/Logo";
import { KeyMark, LoopMark, PrismMark, TapeMark } from "@/components/brand/LogoUniqueMarks";

type MarkComponent = (props: { className?: string; uid: string }) => ReactElement;

export type LogoConcept = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  note: string;
  bullets: string[];
  accent: string;
  glow: string;
  Mark: MarkComponent;
};

const CONCEPTS: LogoConcept[] = [
  {
    slug: "prisma",
    index: "01",
    name: "PRISMA",
    tagline: "Zorro facetado",
    note: "Una cabeza de zorro construida como un cristal: orejas, visor y una N tácita en el negativo.",
    bullets: ["La más geométrica y escalable.", "El visor ácido aguanta el favicon.", "Se siente como un emblema, no como un dibujo."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.16),transparent_62%)]",
    Mark: PrismMark,
  },
  {
    slug: "loop",
    index: "02",
    name: "LOOP",
    tagline: "La N continua",
    note: "Una sola cinta de cromo dibuja la N y termina en dos orejas. Menos cara, más monograma.",
    bullets: ["La más limpia en header y papelería.", "El trazo continuo se lee a cualquier tamaño.", "El punto ácido es el único gesto de color."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.13),transparent_62%)]",
    Mark: LoopMark,
  },
  {
    slug: "tape",
    index: "03",
    name: "TAPE",
    tagline: "Cinta de señal",
    note: "Una cinta de casete con orejas de zorro, dos carretes y play. La marca como objeto coleccionable.",
    bullets: ["La más humana y nostálgica.", "Tiene lectura de producto físico.", "Funciona como sticker y packaging."],
    accent: "text-[#f472b6]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.16),transparent_62%)]",
    Mark: TapeMark,
  },
  {
    slug: "key",
    index: "04",
    name: "KEY",
    tagline: "La llave de acceso",
    note: "Un ojo de cerradura con orejas y NØ dentro. La marca como acceso, no como escaparate.",
    bullets: ["La más directa al beneficio: entrar.", "La silueta sobrevive al favicon.", "El tallo ácido puede animarse como carga."],
    accent: "text-[#38bdf8]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.16),transparent_62%)]",
    Mark: KeyMark,
  },
];

function HeaderStrip({ concept }: { concept: LogoConcept }) {
  const { Mark, slug } = concept;
  return (
    <div className="rounded-[20px] border border-[#a3e635]/20 bg-[#07070a] px-3 py-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Mark uid={`${slug}-header`} className="h-8 w-8 shrink-0" />
          <div className="min-w-0">
            <Wordmark className="block text-[1.05rem] text-[#f2f4f8]" />
            <p className="mt-0.5 font-mono text-[0.32rem] uppercase tracking-[0.22em] text-white/40">DIGITAL STORE</p>
          </div>
        </div>
        <div className="hidden items-center gap-3 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-white/40 sm:flex">
          <span className="text-[#a3e635]">Catálogo</span>
          <span>Streaming</span>
          <span>Música</span>
          <span>Combos</span>
        </div>
        <span className="flex h-7 shrink-0 items-center border border-[#a3e635]/30 bg-[#a3e635]/10 px-2 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-[#d9f99d]">
          Carrito
        </span>
      </div>
    </div>
  );
}

function LogoCard({ concept }: { concept: LogoConcept }) {
  const { slug, index, name, tagline, note, bullets, accent, glow, Mark } = concept;

  return (
    <article id={`logo-${slug}`} className="scroll-mt-24 border border-white/10 bg-[#08080c]">
      <div className="p-4 sm:p-5">
        <header className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className={`font-mono text-[0.44rem] uppercase tracking-[0.18em] ${accent}`}>Propuesta {index} / {tagline}</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] uppercase leading-none text-[#f2f4f8]">{name}</h2>
          </div>
          <span className="font-mono text-[0.6rem] tracking-[0.2em] text-white/20">{index}</span>
        </header>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden border border-white/10 bg-[#07070a]">
            <div className="chrome-grid absolute inset-0 opacity-20" />
            <div className={`absolute inset-0 ${glow}`} />
            <Mark uid={`${slug}-main`} className="relative h-[68%] w-[68%] drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]" />
            <span className="absolute bottom-3 left-3 font-mono text-[0.38rem] uppercase tracking-[0.16em] text-white/35">Marca principal</span>
            <span className="absolute right-3 top-3 font-mono text-[0.38rem] uppercase tracking-[0.16em] text-white/20">NX / {index}</span>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-[0.78rem] leading-relaxed text-white/55">{note}</p>
            <ul className="space-y-1.5">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-[0.72rem] leading-relaxed text-white/45">
                  <span className={`mt-[0.38rem] h-1.5 w-1.5 shrink-0 bg-current ${accent}`} />
                  {bullet}
                </li>
              ))}
            </ul>

            <HeaderStrip concept={concept} />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border border-white/10 bg-[#07070a] p-3">
                <p className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-white/30">Lockup</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <Mark uid={`${slug}-lockup`} className="h-10 w-10 shrink-0" />
                  <div>
                    <Wordmark className="block text-[1.15rem] leading-none text-[#f2f4f8]" />
                    <p className="mt-1 font-mono text-[0.3rem] uppercase tracking-[0.2em] text-white/35">DIGITAL STORE</p>
                  </div>
                </div>
              </div>

              <div className="border border-white/10 bg-[#07070a] p-3">
                <p className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-white/30">Favicon</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[0.7rem] border border-white/10 bg-[#08080c] p-1.5">
                    <Mark uid={`${slug}-64`} className="h-full w-full" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-[0.5rem] border border-white/10 bg-[#08080c] p-1">
                    <Mark uid={`${slug}-32`} className="h-full w-full" />
                  </span>
                  <span className="flex h-4 w-4 items-center justify-center rounded-[0.3rem] border border-white/10 bg-[#08080c] p-0.5">
                    <Mark uid={`${slug}-16`} className="h-full w-full" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

type LogoUniqueLabPreviewProps = {
  concepts?: LogoConcept[];
  round?: string;
  title?: ReactNode;
  intro?: ReactNode;
  previousHref?: string;
  previousLabel?: string;
};

export function LogoUniqueLabPreview({
  concepts = CONCEPTS,
  round = "08",
  title = (
    <>
      Cuatro logos.
      <br />
      <span className="italic text-[#a3e635]">Una señal.</span>
    </>
  ),
  intro = (
    <>
      Cuatro rutas nuevas construidas con el cromo, la N y el zorro de la marca. Míralas en grande,
      en header y a tamaño de favicon antes de elegir.
    </>
  ),
  previousHref = "/preview/logos-7",
  previousLabel = "Logos 07",
}: LogoUniqueLabPreviewProps = {}) {
  return (
    <div className="min-h-screen bg-[#07070a] text-[#f2f4f8]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070a]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-[#f2f4f8]" />
            <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-white/35 sm:inline">Logos / ronda {round}</span>
          </div>
          <nav className="order-3 flex w-full gap-4 overflow-x-auto font-mono text-[0.44rem] uppercase tracking-[0.12em] text-white/35 sm:order-2 sm:w-auto">
            {concepts.map((concept) => (
              <a key={concept.slug} href={`#logo-${concept.slug}`} className="shrink-0 transition hover:text-[#a3e635]">{concept.index}</a>
            ))}
          </nav>
          <div className="order-2 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] sm:order-3">
            <Link href={previousHref} className="text-white/35 transition hover:text-[#f2f4f8]">{previousLabel}</Link>
            <Link href="/preview/labs" className="text-white/35 transition hover:text-[#f2f4f8]">Laboratorio</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-12 pt-16 lg:px-8 lg:pt-20">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(163,230,53,0.10),transparent_40%)]" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#a3e635]">NØVIX / Identidad</p>
          <h1 className="mt-3 max-w-5xl font-display text-[clamp(2.8rem,6.4vw,6rem)] uppercase leading-[0.84] tracking-[-0.02em]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-white/45">
            {intro}
          </p>
          <div className="mt-7 grid gap-2 sm:grid-cols-4">
            {concepts.map((concept) => (
              <a key={concept.slug} href={`#logo-${concept.slug}`} className="border border-white/10 bg-white/[0.03] p-3 transition hover:border-[#a3e635]/50 hover:bg-white/[0.06]">
                <span className={`font-mono text-[0.4rem] uppercase tracking-[0.14em] ${concept.accent}`}>{concept.index}</span>
                <span className="mt-2 block font-display text-[1rem] uppercase leading-none text-[#f2f4f8]">{concept.name}</span>
                <span className="mt-1 block font-mono text-[0.34rem] uppercase tracking-[0.12em] text-white/30">{concept.tagline}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1320px] space-y-6 px-5 py-10 lg:px-8 lg:py-14">
        {concepts.map((concept) => (
          <LogoCard key={concept.slug} concept={concept} />
        ))}
      </main>

      <section className="border-t border-white/10 px-5 py-12 lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 border border-[#a3e635]/40 bg-[#a3e635]/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#a3e635]">Elige una</p>
            <p className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[0.9]">Dime 01, 02, 03 o 04.</p>
          </div>
          <Link href="/" className="inline-flex h-11 items-center border border-white/20 px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-white/55 transition hover:border-[#a3e635] hover:text-[#a3e635]">
            Ver home actual
          </Link>
        </div>
      </section>
    </div>
  );
}
