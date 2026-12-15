import type { Metadata } from "next";
import Link from "next/link";
import {
  FoxBarrio,
  FoxNocturno,
  FoxPapel,
  FoxSignal,
} from "@/components/brand/FoxConceptArt";

export const metadata: Metadata = {
  title: "NØVA — cuatro referencias de zorro",
  robots: { index: false, follow: false },
};

const AI_TELLS = [
  "Demasiados signos cool a la vez: calavera, gafas, cadena, cassette y audífonos. Eso es una lista, no un personaje.",
  "Pose frontal y simétrica, sin gesto ni peso. Un personaje se reconoce por lo que hace, no por lo que lleva.",
  "La calavera tapa la anatomía del zorro: hocico, orejas, mejillas y cola desaparecen.",
  "Vector plano con halftone genérico. No hay mano, textura ni imperfección.",
  "No hay una referencia cultural concreta; por eso se siente generado y no diseñado.",
];

type Concept = {
  key: string;
  title: string;
  subtitle: string;
  lineage: string;
  desc: string;
  take: string[];
  avoid: string;
  palette: string[];
  art: (props: { className?: string; label?: string }) => React.ReactNode;
  bg: string;
  dark: boolean;
};

const CONCEPTS: Concept[] = [
  {
    key: "A",
    title: "Zorro de barrio",
    subtitle: "Cartoon de autor",
    lineage: "Tartakovsky · Hilda · Fantastic Mr. Fox",
    desc: "Zorro flaco y angular, con bolso de mensajero y sonrisa torcida. Una sola posesión: el bolso con la hebilla Ø. El resto es cuerpo y actitud.",
    take: ["Silueta asimétrica", "Línea de tinta con pulso", "Un prop, no cinco"],
    avoid: "Calavera, gafas, cadena y cassette al mismo tiempo.",
    palette: ["#D96B2B", "#F3EAD8", "#171310", "#FF2E8B", "#C6E04A"],
    art: FoxBarrio,
    bg: "#F3EAD8",
    dark: false,
  },
  {
    key: "B",
    title: "Zorro de señal",
    subtitle: "Icono geométrico",
    lineage: "Saul Bass · Paul Rand · Lance Wyman",
    desc: "La marca antes que el personaje: cabeza construida con triángulos y círculos, ojo Ø y cola convertida en onda. Tiene que leerse a 32 px.",
    take: ["Una idea, tres colores", "Ojo Ø como anatomía", "Funciona en favicon y sticker"],
    avoid: "Detalles que desaparecen a tamaño pequeño.",
    palette: ["#1F3BE8", "#F3EAD8", "#171310", "#FF2E8B", "#35E0F0"],
    art: FoxSignal,
    bg: "#1F3BE8",
    dark: true,
  },
  {
    key: "C",
    title: "Zorro nocturno",
    subtitle: "Pintura cinematográfica",
    lineage: "Arcane · Spider-Verse · Klaus",
    desc: "El zorro con volumen y luz de película: pelaje pintado, rim light cian, sombra larga y una ciudad de fondo. Más adulto, más premium.",
    take: ["Luz clave + rim light", "Textura de pelaje", "Sombra y profundidad"],
    avoid: "Gradientes genéricos y brillos de neón sin dirección de luz.",
    palette: ["#B85C28", "#0B1020", "#35E0F0", "#FFB020", "#FF2E8B"],
    art: FoxNocturno,
    bg: "#0B1020",
    dark: true,
  },
  {
    key: "D",
    title: "Zorro de papel",
    subtitle: "Linograbado / risograph",
    lineage: "Editorial colombiana · Fanzine · Powerpaola",
    desc: "Tinta negra, capas mal registradas y papel con fibra. El error controlado es la prueba de que lo hizo una mano, no una máquina.",
    take: ["Textura y registro imperfecto", "Negro + dos tintas", "Humor y calle"],
    avoid: "Vector perfecto, degradados suaves y acabado de plantilla.",
    palette: ["#171310", "#F3EAD8", "#FF2E8B", "#35E0F0", "#D96B2B"],
    art: FoxPapel,
    bg: "#F3EAD8",
    dark: false,
  },
];

export default function ZorrosPage() {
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
          NØVIX · NØVA / Zorro · Referencias
        </span>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#35E0F0]">
            NØVA es un zorro
          </p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.2rem,7.5vw,7rem)] font-black leading-[0.82] tracking-[-0.06em]">
            Cuatro formas de que
            <br />
            <span className="bg-gradient-to-r from-[#E8C27A] via-[#F6E3B4] to-[#C08A2E] bg-clip-text text-transparent">
              <em>se vea diseñado.</em>
            </span>
          </h1>
        </div>
        <div className="border-l border-[#D9A441]/30 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#F3EAD8]/60">
            La calavera con gafas y cassette no falla por fea: falla porque es un collage de signos
            “cool”. Estas cuatro direcciones devuelven al zorro su anatomía, su gesto y una referencia
            concreta. No son el arte final; son el ADN para dibujarlo.
          </p>
          <p className="nvx-hand mt-6 text-2xl text-[#E8C27A]">menos disfraz, más carácter.</p>
        </div>
      </section>

      <section className="mt-10 border-y border-[#D9A441]/25 py-6">
        <div className="grid gap-6 lg:grid-cols-[0.28fr_1fr]">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#FF2E8B]">
              Por qué parece IA
            </p>
            <p className="ed-serif mt-2 text-[1.6rem] font-semibold leading-tight text-[#F3EAD8]">
              Cinco señales.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {AI_TELLS.map((tell, index) => (
              <li key={tell} className="flex gap-3 border-t border-[#F3EAD8]/10 pt-3">
                <span className="font-mono text-[0.5rem] tracking-[0.16em] text-[#D9A441]">
                  0{index + 1}
                </span>
                <p className="text-[0.78rem] leading-relaxed text-[#F3EAD8]/55">{tell}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {CONCEPTS.map((concept) => {
          const Art = concept.art;
          return (
            <article
              key={concept.key}
              id={`z${concept.key}`}
              className="scroll-mt-24 overflow-hidden border border-[#D9A441]/25 bg-[#070707]"
            >
              <div
                className="relative flex h-[440px] items-center justify-center overflow-hidden"
                style={{ background: concept.bg }}
              >
                <span
                  className="pointer-events-none absolute left-3 top-2 font-mono text-[7rem] leading-none tracking-[-0.08em]"
                  style={{ color: concept.dark ? "rgba(243,234,216,0.1)" : "rgba(23,19,16,0.1)" }}
                >
                  {concept.key}
                </span>
                <Art
                  label={`NØVA, referencia ${concept.key}: ${concept.title}`}
                  className="relative z-10 h-full w-auto max-w-full"
                />
                <div
                  className="absolute bottom-3 right-3 flex items-end gap-1 border p-2"
                  style={{
                    borderColor: concept.dark ? "rgba(243,234,216,0.25)" : "rgba(23,19,16,0.25)",
                  }}
                >
                  <Art className="h-8 w-8" />
                  <span
                    className="font-mono text-[0.4rem] uppercase tracking-[0.12em]"
                    style={{ color: concept.dark ? "rgba(243,234,216,0.55)" : "rgba(23,19,16,0.55)" }}
                  >
                    32 px
                  </span>
                </div>
              </div>

              <div className="border-t border-[#D9A441]/20 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[0.5rem] tracking-[0.2em] text-[#D9A441]">
                      {concept.key}
                    </span>
                    <h2 className="ed-serif text-[1.55rem] font-semibold leading-none text-[#F3EAD8]">
                      {concept.title}
                    </h2>
                  </div>
                  <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#F3EAD8]/35">
                    {concept.subtitle}
                  </span>
                </div>

                <p className="mt-2 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#35E0F0]">
                  ADN · {concept.lineage}
                </p>
                <p className="mt-3 text-[0.8rem] leading-relaxed text-[#F3EAD8]/60">{concept.desc}</p>
                {concept.key === "B" && (
                  <Link
                    href="/preview/mascota/senal"
                    className="mt-3 inline-flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#35E0F0] underline decoration-[#35E0F0]/40 underline-offset-4"
                  >
                    Ver mascota completa →
                  </Link>
                )}

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-[#D9A441]">
                      Qué tomar
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {concept.take.map((item) => (
                        <li key={item} className="flex gap-2 text-[0.7rem] leading-relaxed text-[#F3EAD8]/50">
                          <span className="mt-[0.35rem] h-1 w-1 shrink-0 rounded-full bg-[#35E0F0]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-[#FF2E8B]">
                      Qué evitar
                    </p>
                    <p className="mt-2 text-[0.7rem] leading-relaxed text-[#F3EAD8]/45">{concept.avoid}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  {concept.palette.map((color) => (
                    <span
                      key={color}
                      className="h-5 w-5 border border-[#F3EAD8]/20"
                      style={{ background: color }}
                      title={color}
                    />
                  ))}
                  <span className="ml-1 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-[#F3EAD8]/30">
                    paleta
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <footer className="mt-10 border-t border-[#D9A441]/25 pt-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#35E0F0]">
              Siguiente paso
            </p>
            <p className="ed-serif mt-2 text-[1.7rem] font-semibold leading-tight text-[#F3EAD8]">
              Elige A, B, C o D y dibujo el zorro completo.
            </p>
            <p className="mt-2 max-w-xl text-[0.8rem] leading-relaxed text-[#F3EAD8]/55">
              Con la dirección elegida hago frente, 3/4, perfil, tres expresiones y los props. Si
              quieres mezclar, dime qué te gusta de cada una y armo el híbrido.
            </p>
          </div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#D9A441]">
            Dime A · B · C · D
          </p>
        </div>
      </footer>
    </main>
  );
}
