import type { Metadata } from "next";
import { DirectionPage, TropicoLogo, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 11 · Trópico",
  robots: { index: false, follow: false },
};

const TROPICO: DirectionTheme = {
  bg: "#FFF4E0",
  surface: "#FFFFFF",
  surface2: "#E8F7F1",
  text: "#082F49",
  muted: "#3B5F75",
  line: "#FFC98B",
  primary: "#0057FF",
  onPrimary: "#FFFFFF",
  secondary: "#FF5A5F",
  accent: "#00A878",
  displayClass: "font-display",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "24px",
  markRadius: "9999px",
  cardShadow: "0 18px 40px rgba(0,87,255,0.10)",
  patternClass: "tropico-waves",
  logo: <TropicoLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function TropicoHero() {
  return (
    <div className="relative">
      <div
        className="relative overflow-hidden rounded-[28px] border p-4"
        style={{ borderColor: TROPICO.line, background: TROPICO.surface }}
      >
        <div
          className="relative aspect-[4/3] overflow-hidden rounded-[20px]"
          style={{ background: `linear-gradient(160deg, ${TROPICO.primary}, #4FC3F7 55%, ${TROPICO.accent})` }}
        >
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full" style={{ background: TROPICO.accent }} />
          <div className="absolute -bottom-20 -right-14 h-48 w-48 rounded-full" style={{ background: TROPICO.secondary }} />
          <div
            className="absolute left-6 top-6 rounded-full px-3 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em]"
            style={{ background: TROPICO.surface, color: TROPICO.text }}
          >
            Nueva temporada
          </div>
          <div className="absolute inset-x-6 bottom-8">
            <p className="font-display text-[clamp(2.8rem,5vw,4.8rem)] uppercase leading-none text-white">Netflix</p>
            <p className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-white/80">
              Series · Películas · 30 días
            </p>
          </div>
          <div
            className="absolute right-6 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ background: TROPICO.surface, color: TROPICO.primary }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d="M5 3.5 15 9l-10 5.5v-11Z" />
            </svg>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[0.45rem] uppercase tracking-[0.16em]" style={{ color: TROPICO.muted }}>
          <span>Playas · Series · Música</span>
          <span style={{ color: TROPICO.secondary }}>NØVIX Trópico</span>
        </div>
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "11",
  label: "Trópico",
  kicker: "Dirección 11 · NØVIX Trópico",
  title: (
    <>
      Tu entretenimiento, en modo <span style={{ color: TROPICO.secondary }}>trópico</span>.
    </>
  ),
  description:
    "Streaming, música y anime con sabor local. Paga por Nequi o Bancolombia y recibe tu acceso por WhatsApp, sin enredos.",
  heroVisual: <TropicoHero />,
  palette: [
    { name: "Arena", hex: "#FFF4E0", note: "Fondo" },
    { name: "Cobalto", hex: "#0057FF", note: "Acción" },
    { name: "Coral", hex: "#FF5A5F", note: "Acento" },
    { name: "Palma", hex: "#00A878", note: "Apoyo" },
    { name: "Mango", hex: "#FFB703", note: "Detalle" },
  ],
  typeSpecimen: {
    display: "Anton para titulares con sol, playa y movimiento.",
    body: "Manrope para hablar claro, cerca y sin vueltas.",
    mono: "JetBrains Mono para precios, estados y folios.",
  },
  brandKicker: "11 / Marca",
  brandTitle: "Cerca, claro y con sabor local.",
  brandQuote:
    "NØVA es la anfitriona: te recibe, te explica y te acompaña hasta que tu señal queda sonando. NØVIX se siente como una tienda del barrio que conoce a todo el mundo.",
  mascotLabel: "NØVA / Anfitriona",
  footerNote: "NØVIX Trópico · Edición Caribe · 2026",
};

export default function TropicoDirectionPage() {
  return <DirectionPage theme={TROPICO} content={CONTENT} />;
}
