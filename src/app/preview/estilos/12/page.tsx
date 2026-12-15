import type { Metadata } from "next";
import { CromoLogo, DirectionPage, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 12 · Cromo",
  robots: { index: false, follow: false },
};

const CROMO: DirectionTheme = {
  bg: "#E6E8EE",
  surface: "#F8F9FB",
  surface2: "#FFFFFF",
  text: "#0A0A0A",
  muted: "#52525B",
  line: "#A1A1AA",
  primary: "#7C3AED",
  onPrimary: "#FFFFFF",
  secondary: "#06B6D4",
  accent: "#F472B6",
  displayClass: "font-display",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "22px",
  markRadius: "9999px",
  cardShadow: "0 18px 50px rgba(124,58,237,0.18)",
  patternClass: "cromo-grid",
  logo: <CromoLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function CromoHero() {
  return (
    <div className="relative">
      <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center">
        <div className="cromo-orb absolute inset-6 rounded-full" />
        <div className="cromo-shine absolute inset-0 rounded-full" />
        <span className="relative font-display text-6xl italic leading-none" style={{ color: CROMO.text }}>
          NØ
        </span>
        <span
          className="absolute right-2 top-8 flex h-8 w-8 items-center justify-center rounded-full"
          style={{ background: CROMO.accent, color: CROMO.text }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2Z" />
          </svg>
        </span>
      </div>
      <div
        className="mt-4 flex items-center justify-between border p-4"
        style={{ borderColor: CROMO.line, background: CROMO.surface, borderRadius: "22px" }}
      >
        <div>
          <p className="font-mono text-[0.42rem] uppercase tracking-[0.18em]" style={{ color: CROMO.muted }}>
            Ahora en foco
          </p>
          <p className="mt-1 font-display text-xl italic leading-none">Spotify Premium</p>
        </div>
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em]" style={{ color: CROMO.primary }}>
          Y2K / 01
        </span>
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "12",
  label: "Cromo",
  kicker: "Dirección 12 · NØVIX Cromo",
  title: (
    <>
      Tu entretenimiento, versión <span style={{ color: CROMO.primary }}>2.0</span>.
    </>
  ),
  description:
    "Streaming, música y anime con una interfaz que se siente nueva. Activación humana, pagos claros y soporte real, sin perder el brillo.",
  heroVisual: <CromoHero />,
  palette: [
    { name: "Plata", hex: "#E6E8EE", note: "Fondo" },
    { name: "Violeta", hex: "#7C3AED", note: "Acción" },
    { name: "Cian", hex: "#06B6D4", note: "Apoyo" },
    { name: "Negro", hex: "#0A0A0A", note: "Texto" },
    { name: "Rosa", hex: "#F472B6", note: "Detalle" },
  ],
  typeSpecimen: {
    display: "Anton en cursiva para titulares de nueva era.",
    body: "Manrope para leer con claridad sobre el metal.",
    mono: "JetBrains Mono para códigos, estados y versión.",
  },
  brandKicker: "12 / Marca",
  brandTitle: "El futuro también se siente humano.",
  brandQuote:
    "NØVA es la guía: traduce lo nuevo, te acompaña y hace que la tecnología no se sienta fría. NØVIX se ve como el futuro, pero responde como una persona.",
  mascotLabel: "NØVA / Futuro",
  footerNote: "NØVIX Cromo · Y2K edition · 2026",
};

export default function CromoDirectionPage() {
  return <DirectionPage theme={CROMO} content={CONTENT} />;
}
