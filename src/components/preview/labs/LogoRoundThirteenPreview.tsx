"use client";

import { LogoUniqueLabPreview, type LogoConcept } from "@/components/preview/labs/LogoUniqueLabPreview";
import { CutMark, EchoMark, SealMark, StackMark } from "@/components/brand/LogoTypeMarks";

const CONCEPTS: LogoConcept[] = [
  {
    slug: "corte",
    index: "01",
    name: "CORTE",
    tagline: "Wordmark / filo",
    note: "NØVIX atravesado por un corte de cromo y ácido. La marca es pura tipografía con una herida.",
    bullets: ["La más editorial y directa.", "El corte funciona como firma.", "No necesita símbolo para existir."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.15),transparent_62%)]",
    Mark: CutMark,
  },
  {
    slug: "sello",
    index: "02",
    name: "SELLO",
    tagline: "Insignia / 12",
    note: "Un sello circular con 12 marcas y el 12 al centro. La marca como edición, no como app.",
    bullets: ["La más coleccionable y de culto.", "El 12 conecta con “12 · Cromo”.", "Funciona en vinilo, sticker y packaging."],
    accent: "text-[#d8c3a5]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(216,195,165,0.16),transparent_62%)]",
    Mark: SealMark,
  },
  {
    slug: "eco",
    index: "03",
    name: "ECO",
    tagline: "Wordmark / señal",
    note: "Tres capas del wordmark desplazadas. La marca se repite como una señal que rebota.",
    bullets: ["La más dinámica y musical.", "El desplazamiento crea profundidad.", "Se anima solo con mover capas."],
    accent: "text-[#22d3ee]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.15),transparent_62%)]",
    Mark: EchoMark,
  },
  {
    slug: "bloque",
    index: "04",
    name: "BLOQUE",
    tagline: "Wordmark / cartel",
    note: "NØ arriba, VIX abajo, todo dentro de un bloque. La marca como cartel y como pantalla.",
    bullets: ["La más contundente en grande.", "La lectura vertical la hace única.", "Aguanta merch y señalética."],
    accent: "text-[#f472b6]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.15),transparent_62%)]",
    Mark: StackMark,
  },
];

export function LogoRoundThirteenPreview() {
  return (
    <LogoUniqueLabPreview
      concepts={CONCEPTS}
      round="13"
      previousHref="/preview/labs/logos-12"
      previousLabel="Logos 12"
      title={
        <>
          Solo tipografía.
          <br />
          <span className="italic text-[#a3e635]">Sin símbolo.</span>
        </>
      }
      intro="Otra dirección: nada de iconos. Cuatro formas de escribir NØVIX y que la palabra haga todo el trabajo."
    />
  );
}
