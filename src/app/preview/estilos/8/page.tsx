import type { Metadata } from "next";
import { DirectionPage, ViniloLogo, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 08 · Vinilo",
  robots: { index: false, follow: false },
};

const VINILO: DirectionTheme = {
  bg: "#0F0F23",
  surface: "#1B1B30",
  surface2: "#24243D",
  text: "#F8FAFC",
  muted: "#94A3B8",
  line: "#312E81",
  primary: "#22C55E",
  onPrimary: "#0F172A",
  secondary: "#A78BFA",
  accent: "#F97316",
  displayClass: "font-display",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "14px",
  markRadius: "9999px",
  cardShadow: "0 0 50px rgba(34,197,94,0.10)",
  patternClass: "vinilo-grooves",
  logo: <ViniloLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function ViniloHero() {
  return (
    <div className="relative">
      <div
        className="vinilo-spin relative mx-auto aspect-square w-full max-w-[360px] rounded-full"
        style={{
          background: `repeating-radial-gradient(circle, ${VINILO.surface} 0 2px, ${VINILO.bg} 2px 7px)`,
          boxShadow: `0 0 70px ${VINILO.primary}22`,
        }}
      >
        <div
          className="absolute inset-[31%] flex items-center justify-center rounded-full"
          style={{ background: VINILO.primary, color: VINILO.onPrimary }}
        >
          <span className="font-display text-3xl">NØ</span>
        </div>
        <div className="absolute inset-[48%] rounded-full" style={{ background: VINILO.bg }} />
      </div>
      <div
        className="mt-5 flex items-center justify-between border p-3"
        style={{ borderColor: VINILO.line, background: VINILO.surface, borderRadius: "14px" }}
      >
        <div>
          <p className="font-mono text-[0.42rem] uppercase tracking-[0.18em]" style={{ color: VINILO.muted }}>
            Ahora suena
          </p>
          <p className="mt-1 font-display text-xl uppercase">Spotify Premium</p>
        </div>
        <span className="font-mono text-[0.5rem]" style={{ color: VINILO.secondary }}>
          Lado A · 01
        </span>
      </div>
      <div className="mt-3 flex h-8 items-end justify-center gap-1">
        {[0.4, 0.7, 0.5, 0.9, 0.6, 0.8, 0.45, 0.75, 0.55, 0.85, 0.65].map((height, index) => (
          <span
            key={index}
            className="vinilo-bar w-1.5 rounded-full"
            style={{
              height: `${height * 100}%`,
              background: index % 2 ? VINILO.secondary : VINILO.primary,
              animationDelay: `${index * 0.08}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "8",
  label: "Vinilo",
  kicker: "Dirección 08 · NØVIX Vinilo",
  title: (
    <>
      Sintoniza. <span style={{ color: VINILO.primary }}>Repite.</span> Disfruta.
    </>
  ),
  description:
    "Un solo lugar para tus señales de siempre. Activación humana, pagos claros y soporte que responde. Tu entretenimiento, en su propio surco.",
  heroVisual: <ViniloHero />,
  palette: [
    { name: "Surco", hex: "#0F0F23", note: "Fondo" },
    { name: "Play", hex: "#22C55E", note: "Acción" },
    { name: "Lavanda", hex: "#A78BFA", note: "Apoyo" },
    { name: "Etiqueta", hex: "#F8FAFC", note: "Texto" },
    { name: "Ámbar", hex: "#F97316", note: "Detalle" },
  ],
  typeSpecimen: {
    display: "Anton para carátulas, títulos y números de pista.",
    body: "Manrope para letras, descripciones y lectura relajada.",
    mono: "JetBrains Mono para créditos, lados y datos del pedido.",
  },
  brandKicker: "08 / Marca",
  brandTitle: "El lado A de tu entretenimiento.",
  brandQuote:
    "NØVA es la seleccionadora: arma la lista, cuida el orden y te deja escuchar sin fricción. NØVIX se siente como un disco bien puesto, no como una playlist infinita.",
  mascotLabel: "NØVA / Selectora",
  footerNote: "NØVIX Vinilo · Lado A / Lado B · 2026",
};

export default function ViniloDirectionPage() {
  return <DirectionPage theme={VINILO} content={CONTENT} />;
}
