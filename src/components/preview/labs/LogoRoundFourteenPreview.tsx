"use client";

import { LogoUniqueLabPreview, type LogoConcept } from "@/components/preview/labs/LogoUniqueLabPreview";
import { NovaBadgeMark, NovaSilhouetteMark, NovaStampMark, NovaStickerMark } from "@/components/brand/LogoMascotMarks";

const CONCEPTS: LogoConcept[] = [
  {
    slug: "insignia",
    index: "01",
    name: "INSIGNIA",
    tagline: "NØVA / círculo",
    note: "La cabeza de NØVA dentro de un anillo de cromo. La mascota pasa de ilustración a emblema oficial.",
    bullets: ["La más directa y reconocible.", "El anillo la vuelve una insignia.", "Funciona en avatar, sello y header."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.15),transparent_62%)]",
    Mark: NovaBadgeMark,
  },
  {
    slug: "sticker",
    index: "02",
    name: "STICKER",
    tagline: "NØVA / cuerpo",
    note: "NØVA completo dentro de una calcomanía inclinada. La marca como objeto que la gente quiere pegar.",
    bullets: ["La más humana y coleccionable.", "Tiene lectura inmediata de merch.", "El borde ácido la separa del fondo."],
    accent: "text-[#f472b6]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.15),transparent_62%)]",
    Mark: NovaStickerMark,
  },
  {
    slug: "sello",
    index: "03",
    name: "SELLO",
    tagline: "NØVA / 12",
    note: "La cara de NØVA dentro de un sello con el 12. La mascota como edición y garantía.",
    bullets: ["La más premium y ceremonial.", "El 12 conecta con “12 · Cromo”.", "Funciona como garantía de autenticidad."],
    accent: "text-[#d8c3a5]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(216,195,165,0.16),transparent_62%)]",
    Mark: NovaStampMark,
  },
  {
    slug: "silueta",
    index: "04",
    name: "SILUETA",
    tagline: "NØVA / señal",
    note: "NØVA en silueta dentro de una pantalla de señal. La mascota como icono, no como dibujo.",
    bullets: ["La más icónica y misteriosa.", "La silueta sobrevive al favicon.", "Se puede animar como señal."],
    accent: "text-[#22d3ee]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.15),transparent_62%)]",
    Mark: NovaSilhouetteMark,
  },
];

export function LogoRoundFourteenPreview() {
  return (
    <LogoUniqueLabPreview
      concepts={CONCEPTS}
      round="14"
      previousHref="/preview/labs/logos-13"
      previousLabel="Logos 13"
      title={
        <>
          La mascota
          <br />
          <span className="italic text-[#a3e635]">es el logo.</span>
        </>
      }
      intro="Otra dirección: en vez de esconder a NØVA, la convertimos en el sistema. Insignia, sticker, sello y silueta."
    />
  );
}
