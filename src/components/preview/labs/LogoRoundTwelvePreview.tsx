"use client";

import { LogoUniqueLabPreview, type LogoConcept } from "@/components/preview/labs/LogoUniqueLabPreview";
import { AnchorMark, CrownMark, PortalMark, SpiralMark } from "@/components/brand/LogoMythMarks";

const CONCEPTS: LogoConcept[] = [
  {
    slug: "corona",
    index: "01",
    name: "CORONA",
    tagline: "Estatus / cromo",
    note: "Una corona de picos y gemas. La marca como recompensa: lo que se obtiene después de entrar.",
    bullets: ["La más aspiracional y directa.", "Funciona como sello de membresía.", "El centro rosa marca el diamante."],
    accent: "text-[#f472b6]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.15),transparent_62%)]",
    Mark: CrownMark,
  },
  {
    slug: "portal",
    index: "02",
    name: "PORTAL",
    tagline: "Acceso / profundidad",
    note: "Arcos concéntricos que se abren hacia adentro. La marca como puerta: no vende contenido, da entrada.",
    bullets: ["La más conceptual y cinematográfica.", "Los arcos se leen a cualquier tamaño.", "Puede abrirse en motion al hacer hover."],
    accent: "text-[#22d3ee]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.15),transparent_62%)]",
    Mark: PortalMark,
  },
  {
    slug: "espiral",
    index: "03",
    name: "ESPIRAL",
    tagline: "Flujo / señal",
    note: "Una cinta de cromo que gira sobre sí misma. La marca como frecuencia que no termina.",
    bullets: ["La más dinámica y orgánica.", "Tiene lectura de movimiento continuo.", "Ideal para una marca que recomienda."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.15),transparent_62%)]",
    Mark: SpiralMark,
  },
  {
    slug: "ancla",
    index: "04",
    name: "ANCLA",
    tagline: "Confianza / soporte",
    note: "Un ancla de cromo con la N en el centro. La marca como estabilidad: algo a lo que volver.",
    bullets: ["La más seria y confiable.", "La N queda integrada, no protagonista.", "Funciona para soporte y garantía."],
    accent: "text-[#38bdf8]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.15),transparent_62%)]",
    Mark: AnchorMark,
  },
];

export function LogoRoundTwelvePreview() {
  return (
    <LogoUniqueLabPreview
      concepts={CONCEPTS}
      round="12"
      previousHref="/preview/labs/logos-11"
      previousLabel="Logos 11"
      title={
        <>
          Cuatro arquetipos.
          <br />
          <span className="italic text-[#a3e635]">Ninguna N sola.</span>
        </>
      }
      intro="Corona, portal, espiral y ancla. Cuatro formas de contar lo mismo: estatus, acceso, flujo y confianza. Símbolos distintos, no letras disfrazadas."
    />
  );
}
