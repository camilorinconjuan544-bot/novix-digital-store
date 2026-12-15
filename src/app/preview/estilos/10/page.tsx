import type { Metadata } from "next";
import { DirectionPage, SolarLogo, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 10 · Solar",
  robots: { index: false, follow: false },
};

const SOLAR: DirectionTheme = {
  bg: "#F4EBDD",
  surface: "#FFF9EF",
  surface2: "#FFE8C2",
  text: "#14110D",
  muted: "#5B5145",
  line: "#14110D",
  primary: "#FF4D00",
  onPrimary: "#14110D",
  secondary: "#1D4ED8",
  accent: "#FFD23F",
  displayClass: "font-display",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "0px",
  markRadius: "0px",
  cardShadow: "8px 8px 0 #14110D",
  patternClass: "solar-dots",
  logo: <SolarLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function SolarHero() {
  return (
    <div className="relative">
      <div
        className="relative overflow-hidden border-2 p-4"
        style={{ borderColor: SOLAR.text, background: SOLAR.surface, boxShadow: `10px 10px 0 ${SOLAR.text}` }}
      >
        <div className="relative aspect-[4/3] overflow-hidden" style={{ background: SOLAR.primary }}>
          <div className="absolute inset-0 solar-rays" />
          <div
            className="absolute left-6 top-6 border-2 px-2 py-1 font-mono text-[0.44rem] uppercase tracking-[0.18em]"
            style={{ borderColor: SOLAR.text, background: SOLAR.surface }}
          >
            Nuevo
          </div>
          <div className="absolute inset-x-6 bottom-6">
            <p className="font-display text-[clamp(2.8rem,5vw,4.8rem)] uppercase leading-none" style={{ color: SOLAR.onPrimary }}>
              Netflix
            </p>
            <p className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.2em]" style={{ color: SOLAR.onPrimary }}>
              Series · Películas · 30 días
            </p>
          </div>
          <div
            className="absolute right-6 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border-2"
            style={{ borderColor: SOLAR.text, background: SOLAR.accent, color: SOLAR.text }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d="M5 3.5 15 9l-10 5.5v-11Z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[0.45rem] uppercase tracking-[0.16em]" style={{ color: SOLAR.muted }}>
        <span>Señal solar · 24/7</span>
        <span style={{ color: SOLAR.secondary }}>NØVIX Solar</span>
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "10",
  label: "Solar",
  kicker: "Dirección 10 · NØVIX Solar",
  title: (
    <>
      Tu entretenimiento, a <span style={{ color: SOLAR.primary }}>plena luz</span>.
    </>
  ),
  description:
    "Streaming, música y anime con la energía de una tienda que no se esconde. Precios claros, activación humana y soporte real.",
  heroVisual: <SolarHero />,
  palette: [
    { name: "Crema", hex: "#F4EBDD", note: "Fondo" },
    { name: "Naranja", hex: "#FF4D00", note: "Acción" },
    { name: "Cobalto", hex: "#1D4ED8", note: "Apoyo" },
    { name: "Tinta", hex: "#14110D", note: "Texto" },
    { name: "Sol", hex: "#FFD23F", note: "Detalle" },
  ],
  typeSpecimen: {
    display: "Anton para carteles, titulares y precios de impacto.",
    body: "Manrope para explicar rápido y sin letra pequeña.",
    mono: "JetBrains Mono para etiquetas, horarios y folios.",
  },
  brandKicker: "10 / Marca",
  brandTitle: "La energía de una tienda honesta.",
  brandQuote:
    "NØVA es la que pone la cara: responde, aclara y no te deja solo con un formulario. NØVIX se siente como una tienda de barrio que sabe de tecnología.",
  mascotLabel: "NØVA / Energía",
  footerNote: "NØVIX Solar · Edición 2026",
};

export default function SolarDirectionPage() {
  return <DirectionPage theme={SOLAR} content={CONTENT} />;
}
