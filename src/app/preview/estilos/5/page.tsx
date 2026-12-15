import type { Metadata } from "next";
import { CineLogo, DirectionPage, type DirectionContent, type DirectionTheme } from "../ronda2";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 05 · Cine",
  robots: { index: false, follow: false },
};

const CINE: DirectionTheme = {
  bg: "#080812",
  surface: "#111124",
  surface2: "#16162E",
  text: "#F5EFE6",
  muted: "#A7A3B8",
  line: "#2A2740",
  primary: "#E11D48",
  onPrimary: "#FFFFFF",
  secondary: "#D4A24C",
  accent: "#7C6CF0",
  displayClass: "font-display",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "2px",
  markRadius: "2px",
  cardShadow: "0 0 0 1px rgba(225,29,72,0.08), 0 18px 50px rgba(0,0,0,0.25)",
  patternClass: "cine-grain",
  logo: <CineLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function CineHero() {
  return (
    <div className="relative">
      <div
        className="relative overflow-hidden border p-3"
        style={{ borderColor: CINE.line, background: CINE.surface, borderRadius: CINE.radius }}
      >
        <div
          className="relative aspect-[4/3] overflow-hidden"
          style={{ background: `radial-gradient(120% 110% at 50% 0%, ${CINE.primary}44, ${CINE.bg} 68%)` }}
        >
          <div className="absolute inset-0 cine-grain" />
          <div className="absolute inset-0 cine-beam" />
          <div
            className="absolute left-6 top-6 font-mono text-[0.45rem] uppercase tracking-[0.24em]"
            style={{ color: CINE.secondary }}
          >
            Ahora en sala
          </div>
          <div className="absolute inset-x-6 bottom-10">
            <p className="font-display text-[clamp(2.8rem,5vw,4.8rem)] uppercase leading-none">Netflix</p>
            <p className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.2em]" style={{ color: CINE.muted }}>
              Series · Películas · 30 días
            </p>
          </div>
          <div
            className="absolute right-6 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ background: CINE.primary, color: CINE.onPrimary }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d="M5 3.5 15 9l-10 5.5v-11Z" />
            </svg>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-7 cine-film" />
        </div>
      </div>
      <div
        className="mt-3 flex items-center justify-between font-mono text-[0.45rem] uppercase tracking-[0.16em]"
        style={{ color: CINE.muted }}
      >
        <span>Función 02 · 20:30</span>
        <span style={{ color: CINE.secondary }}>Sala NØVIX</span>
      </div>
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "5",
  label: "Cine",
  kicker: "Dirección 05 · Sala NØVIX",
  title: (
    <>
      Entra a la <span style={{ color: CINE.primary }}>sala</span>.
    </>
  ),
  description:
    "Tu próxima historia empieza en NØVIX. Streaming, música y anime con activación humana, sin contraseñas y con seguimiento real.",
  heroVisual: <CineHero />,
  palette: [
    { name: "Sala", hex: "#080812", note: "Fondo" },
    { name: "Telón", hex: "#E11D48", note: "Acción" },
    { name: "Proyector", hex: "#D4A24C", note: "Detalle" },
    { name: "Pantalla", hex: "#F5EFE6", note: "Texto" },
    { name: "Butaca", hex: "#7C6CF0", note: "Apoyo" },
  ],
  typeSpecimen: {
    display: "Anton para cartelera y titulares de alto impacto.",
    body: "Manrope para leer sin fricción en móvil y escritorio.",
    mono: "JetBrains Mono para horarios, folios y datos de función.",
  },
  brandKicker: "05 / Marca",
  brandTitle: "Una sala, no una tienda.",
  brandQuote:
    "NØVA es la acomodadora: te recibe, te explica la función y se queda cerca si algo falla. La experiencia se siente como entrar al cine, no como llenar un formulario.",
  mascotLabel: "NØVA / Acomodadora",
  footerNote: "NØVIX Cine · Función 02 · 2026",
};

export default function CineDirectionPage() {
  return <DirectionPage theme={CINE} content={CONTENT} />;
}
