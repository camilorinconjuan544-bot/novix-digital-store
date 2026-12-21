"use client";

import { LogoUniqueLabPreview, type LogoConcept } from "@/components/preview/labs/LogoUniqueLabPreview";
import { EyeMark, KnotMark, SparkMark, TotemMark } from "@/components/brand/LogoWorldMarks";

const CONCEPTS: LogoConcept[] = [
  {
    slug: "ojo",
    index: "01",
    name: "OJO",
    tagline: "La mirada de NØVA",
    note: "Un ojo-lente de cromo con la N en la pupila. La mascota queda sugerida por la mirada, no por el cuerpo.",
    bullets: ["La más misteriosa y propia.", "La silueta del ojo aguanta el favicon.", "Puede parpadear o escanear en motion."],
    accent: "text-[#22d3ee]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.16),transparent_62%)]",
    Mark: EyeMark,
  },
  {
    slug: "totem",
    index: "02",
    name: "TÓTEM",
    tagline: "Cromo ancestral",
    note: "Una máscara-tótem vertical: orejas, visor ácido y dientes. La marca se vuelve un objeto ceremonial, no un icono tech.",
    bullets: ["La más cultural y difícil de copiar.", "El dorado le da una lectura de valor.", "Tiene presencia en sticker y pantalla."],
    accent: "text-[#d8c3a5]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(216,195,165,0.16),transparent_62%)]",
    Mark: TotemMark,
  },
  {
    slug: "chispa",
    index: "03",
    name: "CHISPA",
    tagline: "La señal enciende",
    note: "Una estrella de cuatro puntas con núcleo ácido. La marca como destello, frecuencia y arranque.",
    bullets: ["La más energética y luminosa.", "La silueta de estrella es única.", "Funciona como sello de “nuevo” o “activo”."],
    accent: "text-[#a3e635]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(163,230,53,0.16),transparent_62%)]",
    Mark: SparkMark,
  },
  {
    slug: "nudo",
    index: "04",
    name: "NUDO",
    tagline: "Todo conectado",
    note: "Dos eslabones de cromo y ácido que se cruzan. La marca como cadena, soporte y vínculo humano.",
    bullets: ["La más humana y relacional.", "La forma de cadena no se parece a nada del mercado.", "El cruce central es el punto de marca."],
    accent: "text-[#f472b6]",
    glow: "bg-[radial-gradient(circle_at_50%_42%,rgba(244,114,182,0.15),transparent_62%)]",
    Mark: KnotMark,
  },
];

export function LogoRoundElevenPreview() {
  return (
    <LogoUniqueLabPreview
      concepts={CONCEPTS}
      round="11"
      previousHref="/preview/labs/logos-10"
      previousLabel="Logos 10"
      title={
        <>
          Cuatro mundos.
          <br />
          <span className="italic text-[#a3e635]">Ninguno se repite.</span>
        </>
      }
      intro="Esta vez no hay cuatro N. Hay cuatro símbolos con historias distintas: mirada, tótem, chispa y cadena. Para que la marca se sienta propia, no como una plantilla."
    />
  );
}
