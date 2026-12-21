"use client";

import { LogoUniqueLabPreview, type LogoConcept } from "@/components/preview/labs/LogoUniqueLabPreview";
import { ArcadeMark, LuxeMark, MonolithMark, TagMark } from "@/components/brand/LogoPersonalityMarks";

const CONCEPTS: LogoConcept[] = [
  {
    slug: "luxe",
    index: "01",
    name: "LUXE",
    tagline: "Serif / champagne",
    note: "Un monograma serif dentro de un doble anillo. La personalidad más elegante: noche, reserva, atención privada.",
    bullets: ["La más premium y adulta.", "El dorado suave cambia el tono de la marca.", "Ideal para membresías y atención VIP."],
    accent: "text-[#d8c3a5]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(216,195,165,0.16),transparent_62%)]",
    Mark: LuxeMark,
  },
  {
    slug: "arcade",
    index: "02",
    name: "ARCADE",
    tagline: "Pixel / neón",
    note: "Una N construida con píxeles dentro de un tile. La personalidad más gamer, joven y juguetona.",
    bullets: ["La más divertida y reconocible.", "Funciona como avatar y sticker.", "El cian y el rosa la separan del resto."],
    accent: "text-[#22d3ee]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.16),transparent_62%)]",
    Mark: ArcadeMark,
  },
  {
    slug: "tag",
    index: "03",
    name: "TAG",
    tagline: "Sticker / calle",
    note: "Un wordmark inclinado, con subrayado de marcador y estrella. La personalidad más callejera y rebelde.",
    bullets: ["La más humana y espontánea.", "Tiene lectura de sticker y merch.", "El ácido y el rosa le dan actitud."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.15),transparent_62%)]",
    Mark: TagMark,
  },
  {
    slug: "monolith",
    index: "04",
    name: "MONOLITH",
    tagline: "Slab / industrial",
    note: "Una N de bloques macizos con cortes de stencil. La personalidad más brutalista y contundente.",
    bullets: ["La más fuerte en tamaño grande.", "El slab sobrevive al favicon.", "Se siente como infraestructura, no como app."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.12),transparent_62%)]",
    Mark: MonolithMark,
  },
];

export function LogoRoundTenPreview() {
  return (
    <LogoUniqueLabPreview
      concepts={CONCEPTS}
      round="10"
      previousHref="/preview/labs/logos-09"
      previousLabel="Logos 09"
      title={
        <>
          Cuatro marcas.
          <br />
          <span className="italic text-[#a3e635]">Cuatro caracteres.</span>
        </>
      }
      intro="Misma tienda, cuatro personalidades: lujo, arcade, calle e industria. No son variaciones de un símbolo; son formas distintas de presentarse."
    />
  );
}
