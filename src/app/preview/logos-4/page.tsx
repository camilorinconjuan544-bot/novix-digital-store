import Link from "next/link";
import type { ReactElement } from "react";
import {
  CalaveraMark,
  CaratulaMark,
  EspectroMark,
  OrbitaMark,
} from "@/components/brand/LogoConcepts";

type MarkComponent = (props: { className?: string; uid: string }) => ReactElement;

type Concept = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  accentBg: string;
  accentText: string;
  accentGlow: string;
  Mark: MarkComponent;
};

const CONCEPTS: Concept[] = [
  {
    slug: "orbita",
    index: "01",
    name: "ØRBITA",
    tagline: "El Ø como esfera",
    description:
      "La marca reduce a NØVA a una esfera de cromo con un corte diagonal. El punto rosa puede leerse como su ojo o como un satélite en órbita.",
    bullets: [
      "Conecta directamente con la esfera de la home.",
      "Funciona como favicon, app icon y estado de carga.",
      "El corte diagonal evita que parezca un planeta genérico.",
    ],
    accentBg: "bg-electric",
    accentText: "text-electric",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(124,58,237,0.16),transparent_62%)]",
    Mark: OrbitaMark,
  },
  {
    slug: "caratula",
    index: "02",
    name: "CARÁTULA NX",
    tagline: "El logo es un estuche",
    description:
      "Una carátula horizontal de cromo con una oreja de zorro recortada en la esquina y una ventana con play. La marca es el objeto que contiene el entretenimiento.",
    bullets: [
      "Traduce la estética de carátula de Cromo a un símbolo.",
      "Tiene una silueta muy distinta a cualquier logo de streaming.",
      "La oreja y el play siguen leyéndose en tamaño pequeño.",
    ],
    accentBg: "bg-neon",
    accentText: "text-neon",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(6,182,212,0.16),transparent_62%)]",
    Mark: CaratulaMark,
  },
  {
    slug: "calavera",
    index: "03",
    name: "CALAVERA DE SEÑAL",
    tagline: "NØVA reducida a sello",
    description:
      "La mascota se convierte en una calavera de zorro geométrica: orejas, ojo Ø, boca de cassette y antenas. Es un sello, no una ilustración de cuerpo completo.",
    bullets: [
      "Lleva la identidad de NØVA calavera al centro de la marca.",
      "Funciona como sticker, sello de confianza y avatar.",
      "Mantiene el tono juguetón con cromo claro y acentos rosa/cian.",
    ],
    accentBg: "bg-acid",
    accentText: "text-acid",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.16),transparent_62%)]",
    Mark: CalaveraMark,
  },
  {
    slug: "espectro",
    index: "04",
    name: "ESPECTRO NØVIX",
    tagline: "La marca como frecuencia",
    description:
      "Una N construida con dos barras de cromo y una diagonal rosa, atravesada por líneas de señal. Es un logo de tienda digital que también se comporta como audio.",
    bullets: [
      "La N se lee de inmediato, incluso a 16 px.",
      "La diagonal rosa y las líneas cian le dan movimiento.",
      "Puede animarse como ecualizador o firma de señal.",
    ],
    accentBg: "bg-electric",
    accentText: "text-electric",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(124,58,237,0.14),transparent_62%)]",
    Mark: EspectroMark,
  },
];

function ConceptCard({ concept }: { concept: Concept }) {
  const { slug, index, name, tagline, description, bullets, accentBg, accentText, accentGlow, Mark } = concept;

  return (
    <article className="surface chamfer relative overflow-hidden">
      <div className={`h-1 w-full ${accentBg}`} />
      <div className="p-5 sm:p-7 lg:p-9">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-bone/40">
              Propuesta {index}
            </p>
            <h2 className="display mt-2 text-[clamp(2.2rem,5vw,4.1rem)] leading-none text-bone">
              {name}
            </h2>
            <p className={`mt-2 font-mono text-[0.58rem] uppercase tracking-[0.2em] ${accentText}`}>
              {tagline}
            </p>
          </div>
          <span className="font-mono text-[0.7rem] tracking-[0.2em] text-bone/20">{index}</span>
        </header>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden border border-line bg-void">
            <div className="absolute inset-0 chrome-grid opacity-60" />
            <div className={`absolute inset-0 ${accentGlow}`} />
            <Mark
              uid={`${slug}-main`}
              className="relative h-[66%] w-[66%] drop-shadow-[0_24px_45px_rgba(10,10,10,0.22)]"
            />
            <span className="absolute bottom-3 left-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/35">
              Marca principal
            </span>
            <span className="absolute right-3 top-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/25">
              NX / {index}
            </span>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-sm leading-relaxed text-bone/65">{description}</p>
            <ul className="space-y-2">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-bone/60">
                  <span className={`mt-[0.45rem] h-1.5 w-1.5 shrink-0 ${accentBg}`} />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-auto grid gap-3 sm:grid-cols-2">
              <div className="border border-line bg-surface p-4">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/35">
                  Lockup horizontal
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0">
                    <Mark uid={`${slug}-lockup`} className="h-full w-full" />
                  </div>
                  <div>
                    <p className="display text-[1.55rem] leading-none text-bone">NØVIX</p>
                    <p className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.24em] text-bone/40">
                      DIGITAL STORE
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-line bg-surface p-4">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/35">
                  App icon / favicon
                </p>
                <div className="mt-4 flex items-end gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1rem] border border-line bg-void p-2 shadow-[0_10px_24px_-12px_rgba(10,10,10,0.35)]">
                    <Mark uid={`${slug}-icon`} className="h-full w-full" />
                  </div>
                  <div className="flex items-end gap-1.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-[0.55rem] border border-line bg-void p-1">
                      <Mark uid={`${slug}-fav32`} className="h-full w-full" />
                    </div>
                    <div className="flex h-4 w-4 items-center justify-center rounded-[0.3rem] border border-line bg-void p-0.5">
                      <Mark uid={`${slug}-fav16`} className="h-full w-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LogosFourPage() {
  return (
    <main className="min-h-screen bg-void pb-20 text-bone">
      <div className="container-nx pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <Link
            href="/"
            className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-bone/50 transition hover:text-bone"
          >
            ← Volver a la tienda
          </Link>
          <p className="font-mono text-[0.52rem] uppercase tracking-[0.22em] text-bone/35">
            NØVIX / Logo lab · Ronda 04
          </p>
        </div>

        <section className="py-12 sm:py-16">
          <p className="eyebrow text-electric">Cuatro rutas de marca</p>
          <h1 className="display mt-3 text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.82] text-bone">
            CUATRO LOGOS.
            <br />
            <span className="text-electric">UN SOLO NØVIX.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-bone/60 sm:text-base">
            Ninguna es una variación del mismo zorro. Cada propuesta resuelve la marca desde un
            lugar distinto: el símbolo, el objeto, la mascota o la señal. Míralas en grande, en
            lockup y a tamaño de favicon antes de elegir.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="border border-line bg-surface px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/45">
              Cromo · plata + violeta + cian + rosa
            </span>
            <span className="border border-line bg-surface px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/45">
              Anton · Manrope · JetBrains Mono
            </span>
          </div>
        </section>

        <div className="space-y-8">
          {CONCEPTS.map((concept) => (
            <ConceptCard key={concept.slug} concept={concept} />
          ))}
        </div>

        <section className="surface mt-10 p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Prueba de escala</p>
              <h2 className="display mt-2 text-[clamp(1.8rem,4vw,2.8rem)] leading-none text-bone">
                ¿CUÁL SOBREVIVE AL FAVICON?
              </h2>
            </div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/35">
              64 px / 32 px / 16 px
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONCEPTS.map(({ slug, name, Mark, accentBg }) => (
              <div key={slug} className="border border-line bg-void p-4">
                <div className="flex items-end gap-4">
                  <Mark uid={`${slug}-scale64`} className="h-16 w-16" />
                  <Mark uid={`${slug}-scale32`} className="h-8 w-8" />
                  <Mark uid={`${slug}-scale16`} className="h-4 w-4" />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 ${accentBg}`} />
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-bone/55">
                    {name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/30">
          Elige una propuesta y la llevo a SVG final, favicon, header y app icon.
        </p>
      </div>
    </main>
  );
}
