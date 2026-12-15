import Link from "next/link";
import type { ReactElement } from "react";
import {
  BladeNMark,
  CyberVisorMark,
  MechaFoxMark,
  OniMaskMark,
  ShinobiFoxMark,
  StreetWordmarkMark,
} from "@/components/brand/LogoConceptsD";

type MarkComponent = (props: { className?: string; uid: string; compact?: boolean }) => ReactElement;

type Concept = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  accentBg: string;
  accentText: string;
  accentGlow: string;
  wide?: boolean;
  Mark: MarkComponent;
};

const CONCEPTS: Concept[] = [
  {
    slug: "visor",
    index: "01",
    name: "CYBER FOX 01",
    tagline: "Visor y colmillo",
    description:
      "La versión más directa de la ruta cyber: cabeza angular, visor cian, rayo rosa y colmillos. Es la evolución del logo que te gustó.",
    accentBg: "bg-acid",
    accentText: "text-acid",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.2),transparent_62%)]",
    Mark: CyberVisorMark,
  },
  {
    slug: "oni",
    index: "02",
    name: "CYBER ONI",
    tagline: "Máscara oni",
    description:
      "Un oni de cromo con cuernos, tercer ojo y dentadura afilada. Más anime, más máscara, más personaje; menos logo corporativo.",
    accentBg: "bg-acid",
    accentText: "text-acid",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.2),transparent_62%)]",
    Mark: OniMaskMark,
  },
  {
    slug: "mecha",
    index: "03",
    name: "MECHA FOX",
    tagline: "Robot de señal",
    description:
      "Un zorro robot con antenas, visor único y líneas de circuito. La lectura más mecha: tecnología, gaming y ciencia ficción.",
    accentBg: "bg-neon",
    accentText: "text-neon",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(6,182,212,0.2),transparent_62%)]",
    Mark: MechaFoxMark,
  },
  {
    slug: "shinobi",
    index: "04",
    name: "SHINOBI FOX",
    tagline: "Corte ninja",
    description:
      "Zorro con cinta ninja, máscara y un tajo rosa que cruza la cara. La opción más anime clásico y más reconocible en silueta.",
    accentBg: "bg-electric",
    accentText: "text-electric",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(124,58,237,0.2),transparent_62%)]",
    Mark: ShinobiFoxMark,
  },
  {
    slug: "blade",
    index: "05",
    name: "NØVIX BLADE",
    tagline: "N de esports",
    description:
      "Una N afilada dentro de un hexágono, con una hoja rosa y líneas de velocidad. La ruta más abstracta y más de equipo competitivo.",
    accentBg: "bg-acid",
    accentText: "text-acid",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.18),transparent_62%)]",
    Mark: BladeNMark,
  },
  {
    slug: "street",
    index: "06",
    name: "NØVIX STREET",
    tagline: "Tag de calle",
    description:
      "El wordmark inclinado, en cromo y con un rayo atravesando la X. La marca se vuelve tag, sticker y gráfica de calle.",
    accentBg: "bg-neon",
    accentText: "text-neon",
    accentGlow: "bg-[radial-gradient(circle_at_50%_42%,rgba(6,182,212,0.18),transparent_62%)]",
    wide: true,
    Mark: StreetWordmarkMark,
  },
];

function CyberCard({ concept }: { concept: Concept }) {
  const { slug, index, name, tagline, description, accentBg, accentText, accentGlow, wide, Mark } = concept;

  return (
    <article className="surface chamfer overflow-hidden">
      <div className={`h-1 w-full ${accentBg}`} />
      <div className="p-4 sm:p-5">
        <header>
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-bone/35">
              Variante {index}
            </p>
            <span className="font-mono text-[0.55rem] tracking-[0.2em] text-bone/20">{index}</span>
          </div>
          <h2 className="display mt-2 text-[clamp(1.65rem,2.6vw,2.2rem)] leading-none text-bone">
            {name}
          </h2>
          <p className={`mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.18em] ${accentText}`}>
            {tagline}
          </p>
        </header>

        <div className="relative mt-4 flex aspect-square items-center justify-center overflow-hidden border border-line bg-void">
          <div className="absolute inset-0 chrome-grid opacity-60" />
          <div className={`absolute inset-0 ${accentGlow}`} />
          <Mark
            uid={`${slug}-main`}
            className={`relative drop-shadow-[0_18px_30px_rgba(10,10,10,0.25)] ${
              wide ? "h-[48%] w-[86%]" : "h-[72%] w-[72%]"
            }`}
          />
        </div>

        <p className="mt-3 min-h-[3.5rem] text-[0.78rem] leading-relaxed text-bone/60">{description}</p>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9">
              <Mark uid={`${slug}-lockup`} className="h-full w-full" compact />
            </div>
            <div>
              <p className="display text-[1.05rem] leading-none text-bone">NØVIX</p>
              <p className="mt-0.5 font-mono text-[0.36rem] uppercase tracking-[0.22em] text-bone/40">
                DIGITAL STORE
              </p>
            </div>
          </div>
          <div className="flex items-end gap-1.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-[0.6rem] border border-line bg-void p-1">
              <Mark uid={`${slug}-icon`} className="h-full w-full" compact />
            </div>
            <div className="flex h-4 w-4 items-center justify-center rounded-[0.3rem] border border-line bg-void p-0.5">
              <Mark uid={`${slug}-fav`} className="h-full w-full" compact />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LogosSevenPage() {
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
            NØVIX / Logo lab · Cyber 02
          </p>
        </div>

        <section className="py-12 sm:py-16">
          <p className="eyebrow text-electric">NØVIX // Cyber · Ronda 02</p>
          <h1 className="display mt-3 text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.82] text-bone">
            MISMA DIRECCIÓN.
            <br />
            <span className="text-electric">SEIS CORTES.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-bone/60 sm:text-base">
            Te gustó NØVIX // CYBER. Estas seis variantes se quedan en ese territorio: zorro cyber,
            oni, mecha, shinobi, N de esports y tag de calle. Elige una y la afino.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Anime", "Gaming", "Esports", "Cyber", "Cromo"].map((tag) => (
              <span
                key={tag}
                className="border border-line bg-surface px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-bone/45"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {CONCEPTS.map((concept) => (
            <CyberCard key={concept.slug} concept={concept} />
          ))}
        </div>

        <section className="surface mt-8 p-5 sm:p-7">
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

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONCEPTS.map(({ slug, name, Mark, accentBg, wide }) => (
              <div key={slug} className="border border-line bg-void p-4">
                <div className="flex items-end gap-3">
                  <Mark uid={`${slug}-scale64`} className={wide ? "h-8 w-20" : "h-16 w-16"} />
                  <Mark uid={`${slug}-scale32`} className={wide ? "h-5 w-12" : "h-8 w-8"} />
                  <Mark uid={`${slug}-scale16`} className={wide ? "h-3 w-8" : "h-4 w-4"} />
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 ${accentBg}`} />
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-bone/55">
                    {name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/30">
          Elige una variante y la llevo a SVG final, header, favicon, app icon y OG.
        </p>
      </div>
    </main>
  );
}
