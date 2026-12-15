import Link from "next/link";
import type { ReactElement } from "react";
import {
  AnimeGamingMark,
  Emblem3DMark,
  FashionWordmark,
  MascotStickerMark,
} from "@/components/brand/LogoConceptsC";

type MarkComponent = (props: { className?: string; uid: string; compact?: boolean }) => ReactElement;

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
  wordmark?: boolean;
  Mark: MarkComponent;
};

const CONCEPTS: Concept[] = [
  {
    slug: "mascota",
    index: "A",
    name: "NØVA STICKER",
    tagline: "Mascota protagonista",
    description:
      "NØVA completa, ilustrada y recortada como sticker. La mascota es la marca: orejas, calavera, cadena y actitud, sin esconderla detrás de un símbolo abstracto.",
    bullets: [
      "La opción más humana y más fácil de recordar.",
      "Funciona en stickers, packaging, redes y avatar.",
      "El wordmark acompaña, no compite con la mascota.",
    ],
    accentBg: "bg-acid",
    accentText: "text-acid",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.18),transparent_62%)]",
    Mark: MascotStickerMark,
  },
  {
    slug: "emblema",
    index: "B",
    name: "NØVIX EMBLEMA 3D",
    tagline: "Cromo con volumen",
    description:
      "Un escudo de cromo con NØ embossado, orejas de zorro y biseles reales. La marca se siente como una insignia física, no como un icono plano.",
    bullets: [
      "El cromo de la home convertido en emblema.",
      "El escudo aguanta bien en header, sello y merch.",
      "Más premium y más tangible que un símbolo plano.",
    ],
    accentBg: "bg-neon",
    accentText: "text-neon",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(6,182,212,0.18),transparent_62%)]",
    Mark: Emblem3DMark,
  },
  {
    slug: "wordmark",
    index: "C",
    name: "NØVIX WORDMARK",
    tagline: "Solo tipografía",
    description:
      "Sin símbolo: NØVIX en una serif de alto contraste, con la Ø en cromo. La marca es la palabra, como una casa de moda o un sello discográfico.",
    bullets: [
      "La ruta más limpia y más editorial.",
      "La Ø cromada es el único gesto gráfico.",
      "El monograma NØ resuelve el favicon y el avatar.",
    ],
    accentBg: "bg-electric",
    accentText: "text-electric",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(124,58,237,0.16),transparent_62%)]",
    wordmark: true,
    Mark: FashionWordmark,
  },
  {
    slug: "cyber",
    index: "D",
    name: "NØVIX // CYBER",
    tagline: "Anime / gaming",
    description:
      "Un zorro cyber con visor, rayos y esquinas afiladas. Energía de esports, no de tienda limpia: la marca entra como un fighter, no como un banco.",
    bullets: [
      "La opción con más actitud y más movimiento.",
      "El visor y el rayo sobreviven al favicon.",
      "Ideal si NØVIX quiere hablarle a anime y gaming de frente.",
    ],
    accentBg: "bg-acid",
    accentText: "text-acid",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.18),transparent_62%)]",
    Mark: AnimeGamingMark,
  },
];

function ConceptCard({ concept }: { concept: Concept }) {
  const { slug, index, name, tagline, description, bullets, accentBg, accentText, accentGlow, wordmark, Mark } = concept;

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
              {wordmark ? (
                <div className="border border-line bg-surface p-4 sm:col-span-2">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/35">
                    Wordmark completo
                  </p>
                  <div className="mt-4 flex items-center justify-center px-2">
                    <Mark uid={`${slug}-lockup`} className="h-12 w-full" />
                  </div>
                </div>
              ) : (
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
              )}

              <div className={`border border-line bg-surface p-4 ${wordmark ? "sm:col-span-2" : ""}`}>
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/35">
                  App icon / favicon
                </p>
                <div className="mt-4 flex items-end gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1rem] border border-line bg-void p-2 shadow-[0_10px_24px_-12px_rgba(10,10,10,0.35)]">
                    <Mark uid={`${slug}-icon`} className="h-full w-full" compact />
                  </div>
                  <div className="flex items-end gap-1.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-[0.55rem] border border-line bg-void p-1">
                      <Mark uid={`${slug}-fav32`} className="h-full w-full" compact />
                    </div>
                    <div className="flex h-4 w-4 items-center justify-center rounded-[0.3rem] border border-line bg-void p-0.5">
                      <Mark uid={`${slug}-fav16`} className="h-full w-full" compact />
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
            NØVIX / Logo lab · Territorios A–D
          </p>
        </div>

        <section className="py-12 sm:py-16">
          <p className="eyebrow text-electric">Un territorio · un logo</p>
          <h1 className="display mt-3 text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.82] text-bone">
            UNO DE CADA UNO.
            <br />
            <span className="text-electric">TÚ ELIGES.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-bone/60 sm:text-base">
            A. Mascota protagonista. B. Emblema 3D. C. Wordmark de moda. D. Anime/gaming.
            Cuatro territorios distintos, no cuatro variaciones del mismo dibujo.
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
