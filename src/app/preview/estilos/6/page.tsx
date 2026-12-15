import type { Metadata } from "next";
import { DirectionPage, MuseoLogo, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 06 · Museo",
  robots: { index: false, follow: false },
};

const MUSEO: DirectionTheme = {
  bg: "#0E1712",
  surface: "#14211A",
  surface2: "#1A2A20",
  text: "#EDE7DA",
  muted: "#A6B3A6",
  line: "#2A3A30",
  primary: "#C6A15B",
  onPrimary: "#0E1712",
  secondary: "#8FA68E",
  accent: "#B5522F",
  displayClass: "font-serif",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "0px",
  markRadius: "9999px",
  patternClass: "museo-grain",
  logo: <MuseoLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function MuseoHero() {
  return (
    <div className="relative">
      <div className="border p-3" style={{ borderColor: MUSEO.primary, background: MUSEO.surface }}>
        <div className="border p-6" style={{ borderColor: MUSEO.line }}>
          <div
            className="flex items-center justify-between font-mono text-[0.42rem] uppercase tracking-[0.2em]"
            style={{ color: MUSEO.muted }}
          >
            <span>Pieza 01</span>
            <span>Streaming</span>
          </div>
          <div className="mt-8 flex aspect-[4/5] items-center justify-center" style={{ background: MUSEO.bg }}>
            <span className="font-serif text-[7rem] leading-none" style={{ color: MUSEO.primary }}>
              N
            </span>
          </div>
          <div className="mt-6">
            <p className="font-serif text-[1.8rem] leading-none">Netflix</p>
            <p className="mt-2 font-mono text-[0.45rem] uppercase tracking-[0.18em]" style={{ color: MUSEO.muted }}>
              Series y películas · 30 días
            </p>
          </div>
        </div>
      </div>
      <div
        className="mt-3 flex items-center justify-between border-t pt-3 font-mono text-[0.42rem] uppercase tracking-[0.16em]"
        style={{ borderColor: MUSEO.line, color: MUSEO.muted }}
      >
        <span>Colección permanente</span>
        <span style={{ color: MUSEO.secondary }}>Sala 02</span>
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "6",
  label: "Museo",
  kicker: "Dirección 06 · NØVIX Museo",
  title: (
    <>
      Una <span style={{ color: MUSEO.primary }}>colección</span>, no un catálogo.
    </>
  ),
  description:
    "Seleccionamos pocas señales y las activamos con cuidado. Sin ruido, sin letra pequeña y sin contraseñas: solo entretenimiento que vale la pena.",
  heroVisual: <MuseoHero />,
  palette: [
    { name: "Bosque", hex: "#0E1712", note: "Fondo" },
    { name: "Latón", hex: "#C6A15B", note: "Acento" },
    { name: "Hueso", hex: "#EDE7DA", note: "Texto" },
    { name: "Salvia", hex: "#8FA68E", note: "Apoyo" },
    { name: "Terracota", hex: "#B5522F", note: "Detalle" },
  ],
  typeSpecimen: {
    display: "Serif de colección para titulares, fichas y plaques.",
    body: "Manrope para descripciones largas y lectura cómoda.",
    mono: "JetBrains Mono para números de sala, precios y créditos.",
  },
  brandKicker: "06 / Marca",
  brandTitle: "El museo de lo que sí vale la pena.",
  brandQuote:
    "NØVA es la curadora: elige la pieza, explica por qué está ahí y acompaña la visita. NØVIX se siente como una colección pequeña, no como un bazar de enlaces.",
  mascotLabel: "NØVA / Curadora",
  footerNote: "NØVIX Museo · Colección 2026",
};

export default function MuseoDirectionPage() {
  return <DirectionPage theme={MUSEO} content={CONTENT} />;
}
