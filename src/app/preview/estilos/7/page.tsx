import type { Metadata } from "next";
import { DirectionPage, PixelLogo, type DirectionContent, type DirectionTheme } from "../ronda2";
import { PRODUCTS } from "../data";

export const metadata: Metadata = {
  title: "NØVIX — Dirección 07 · Pixel",
  robots: { index: false, follow: false },
};

const PIXEL: DirectionTheme = {
  bg: "#EEF2FF",
  surface: "#FFFFFF",
  surface2: "#E0E7FF",
  text: "#0F172A",
  muted: "#475569",
  line: "#C7D2FE",
  primary: "#4F46E5",
  onPrimary: "#FFFFFF",
  secondary: "#34D399",
  accent: "#FB7185",
  displayClass: "font-mono",
  bodyClass: "font-sans",
  monoClass: "font-mono",
  radius: "0px",
  markRadius: "0px",
  cardShadow: "6px 6px 0 #4F46E5",
  patternClass: "pixel-grid",
  logo: <PixelLogo />,
  nav: ["Paleta", "Tipografía", "Planes", "Catálogo", "Marca"],
};

function PixelHero() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {PRODUCTS.slice(0, 4).map((product, index) => (
        <div
          key={product.slug}
          className="border-2 p-3"
          style={{ borderColor: PIXEL.text, background: PIXEL.surface, boxShadow: `6px 6px 0 ${PIXEL.primary}` }}
        >
          <div
            className="flex items-center justify-between font-mono text-[0.4rem] uppercase tracking-[0.14em]"
            style={{ color: PIXEL.muted }}
          >
            <span>0{index + 1}</span>
            <span className="h-1.5 w-1.5" style={{ background: PIXEL.secondary }} />
          </div>
          <div className="mt-4 flex h-20 items-center justify-center" style={{ background: PIXEL.bg }}>
            <span className="text-2xl font-bold" style={{ color: product.color }}>
              {product.mark}
            </span>
          </div>
          <p className="mt-2 font-mono text-[0.7rem] font-bold uppercase">{product.name}</p>
          <p className="mt-0.5 font-mono text-[0.4rem] uppercase tracking-[0.12em]" style={{ color: PIXEL.muted }}>
            {product.price}
          </p>
        </div>
      ))}
    </div>
  );
}

const CONTENT: DirectionContent = {
  id: "7",
  label: "Pixel",
  kicker: "Dirección 07 · NØVIX Pixel",
  title: (
    <>
      Tu señal, en <span style={{ color: PIXEL.primary }}>píxeles</span> claros.
    </>
  ),
  description:
    "Elige el servicio, paga por Nequi o Bancolombia y recibe el acceso por WhatsApp. Simple, claro, sin cuentas ni contraseñas.",
  heroVisual: <PixelHero />,
  palette: [
    { name: "Papel", hex: "#EEF2FF", note: "Fondo" },
    { name: "Índigo", hex: "#4F46E5", note: "Acción" },
    { name: "Menta", hex: "#34D399", note: "Estado" },
    { name: "Tinta", hex: "#0F172A", note: "Texto" },
    { name: "Coral", hex: "#FB7185", note: "Aviso" },
  ],
  typeSpecimen: {
    display: "Mono en mayúsculas para titulares de sistema y precios.",
    body: "Manrope para explicar sin ruido y leer rápido en móvil.",
    mono: "JetBrains Mono para etiquetas, estados y datos del pedido.",
  },
  brandKicker: "07 / Marca",
  brandTitle: "Un sistema claro, no un laberinto.",
  brandQuote:
    "NØVA es la guía: muestra el camino, marca lo importante y no te hace adivinar. NØVIX se siente como una herramienta ordenada, no como una tienda que esconde condiciones.",
  mascotLabel: "NØVA / Guía",
  footerNote: "NØVIX Pixel · v2.0 · 2026",
};

export default function PixelDirectionPage() {
  return <DirectionPage theme={PIXEL} content={CONTENT} />;
}
