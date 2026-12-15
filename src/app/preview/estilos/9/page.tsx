import type { Metadata } from "next";
import { AuroraLogo, DirectionPage, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 09 · Aurora",
  robots: { index: false, follow: false },
};

const AURORA: DirectionTheme = {
  bg: "#070B1A",
  surface: "rgba(255,255,255,0.06)",
  surface2: "rgba(255,255,255,0.10)",
  text: "#EAF2FF",
  muted: "#9FB0C9",
  line: "rgba(255,255,255,0.14)",
  primary: "#5EEAD4",
  onPrimary: "#062A2A",
  secondary: "#8B5CF6",
  accent: "#FBBF24",
  displayClass: "font-display",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "18px",
  markRadius: "9999px",
  cardShadow: "0 20px 60px rgba(94,234,212,0.10)",
  patternClass: "aurora-grid",
  logo: <AuroraLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function AuroraHero() {
  return (
    <div
      className="relative overflow-hidden rounded-[26px] border p-4"
      style={{ borderColor: AURORA.line, background: AURORA.surface }}
    >
      <div className="aurora-orb absolute -left-12 -top-12 h-56 w-56 rounded-full" />
      <div className="aurora-orb absolute -bottom-16 -right-10 h-64 w-64 rounded-full" style={{ animationDelay: "-3s" }} />
      <div className="aurora-glass relative rounded-[20px] border p-6" style={{ borderColor: AURORA.line }}>
        <div className="flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.2em]">
          <span style={{ color: AURORA.muted }}>Señal 01</span>
          <span style={{ color: AURORA.primary }}>Live</span>
        </div>
        <div className="mt-8 flex items-center justify-center">
          <div
            className="flex h-44 w-44 items-center justify-center rounded-full border"
            style={{
              borderColor: AURORA.primary,
              background: "rgba(94,234,212,0.08)",
              boxShadow: `0 0 70px ${AURORA.primary}33`,
            }}
          >
            <span className="font-display text-6xl leading-none">N</span>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-2">
          {["Netflix", "Disney+", "Max"].map((name) => (
            <span
              key={name}
              className="border px-2 py-2 text-center font-mono text-[0.44rem] uppercase tracking-[0.12em]"
              style={{ borderColor: AURORA.line, color: AURORA.muted, borderRadius: "9999px" }}
            >
              {name}
            </span>
          ))}
        </div>
        <div
          className="mt-6 flex items-center justify-between border-t pt-4 font-mono text-[0.44rem] uppercase tracking-[0.14em]"
          style={{ borderColor: AURORA.line, color: AURORA.muted }}
        >
          <span>Streaming · Música · Anime</span>
          <span style={{ color: AURORA.secondary }}>NØVIX</span>
        </div>
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "9",
  label: "Aurora",
  kicker: "Dirección 09 · NØVIX Aurora",
  title: (
    <>
      Tu señal, <span style={{ color: AURORA.primary }}>sin límite</span>.
    </>
  ),
  description:
    "Streaming, música y anime con activación humana. Una experiencia visual que se siente como una señal limpia, no como un catálogo más.",
  heroVisual: <AuroraHero />,
  palette: [
    { name: "Noche", hex: "#070B1A", note: "Fondo" },
    { name: "Aurora", hex: "#5EEAD4", note: "Acción" },
    { name: "Violeta", hex: "#8B5CF6", note: "Apoyo" },
    { name: "Hielo", hex: "#EAF2FF", note: "Texto" },
    { name: "Oro", hex: "#FBBF24", note: "Detalle" },
  ],
  typeSpecimen: {
    display: "Anton para titulares de señal y números grandes.",
    body: "Manrope para explicar con calma y leer en móvil.",
    mono: "JetBrains Mono para estados, señales y datos.",
  },
  brandKicker: "09 / Marca",
  brandTitle: "Una señal que se siente viva.",
  brandQuote:
    "NØVA es la frecuencia: aparece cuando la necesitas, te guía y se retira para dejarte disfrutar. NØVIX se siente como una transmisión limpia, no como una tienda que grita.",
  mascotLabel: "NØVA / Señal",
  footerNote: "NØVIX Aurora · Glass edition · 2026",
};

export default function AuroraDirectionPage() {
  return <DirectionPage theme={AURORA} content={CONTENT} />;
}
