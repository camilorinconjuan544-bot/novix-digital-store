"use client";

import { LogoUniqueLabPreview, type LogoConcept } from "@/components/preview/labs/LogoUniqueLabPreview";
import { DiscMark, FrameMark, MonoMark, PulseMark } from "@/components/brand/LogoMinimalMarks";

const CONCEPTS: LogoConcept[] = [
  {
    slug: "mono",
    index: "01",
    name: "MONO",
    tagline: "Solo tipografía",
    note: "NØ como única materia: un monograma de cromo dentro de un escudo. Sin mascota, sin objeto, sin explicación.",
    bullets: ["La más premium y editorial.", "NØ se lee como firma, no como personaje.", "Aguanta header, factura y favicon."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.14),transparent_62%)]",
    Mark: MonoMark,
  },
  {
    slug: "pulse",
    index: "02",
    name: "PULSE",
    tagline: "La N como señal",
    note: "Una N de una sola línea ácida dentro de un tile. La marca se comporta como un pulso, no como un dibujo.",
    bullets: ["La más tech y la más fácil de animar.", "El trazo funciona a 16 px.", "El punto rosa marca el nodo de la señal."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.13),transparent_62%)]",
    Mark: PulseMark,
  },
  {
    slug: "disc",
    index: "03",
    name: "DISC",
    tagline: "El objeto de cromo",
    note: "Un disco de cromo con surcos y NØ al centro. La marca como objeto de música y streaming, sin mascota.",
    bullets: ["La más física y coleccionable.", "El centro ácido se lee a tamaño pequeño.", "Funciona en packaging, sticker y avatar."],
    accent: "text-[#f472b6]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.15),transparent_62%)]",
    Mark: DiscMark,
  },
  {
    slug: "frame",
    index: "04",
    name: "FRAME",
    tagline: "La N en el visor",
    note: "Una N de cromo dentro de un marco de cámara. La marca como pantalla, acceso y punto de vista.",
    bullets: ["La más streaming y cinematográfica.", "Las esquinas ácidas dan una silueta propia.", "Se siente técnica sin volverse fría."],
    accent: "text-[#38bdf8]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.15),transparent_62%)]",
    Mark: FrameMark,
  },
];

export function LogoRoundNinePreview() {
  return (
    <LogoUniqueLabPreview
      concepts={CONCEPTS}
      round="09"
      previousHref="/preview/labs/logos"
      previousLabel="Logos 08"
      title={
        <>
          Sin mascota.
          <br />
          <span className="italic text-[#a3e635]">Más marca.</span>
        </>
      }
      intro="Otra ruta: menos personaje, más sistema. Monograma, señal, disco y visor. Cuatro logos para una tienda que ya tiene una identidad fuerte."
    />
  );
}
