import Link from "next/link";
import type { ReactNode } from "react";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { PLANS, PRODUCTS, TRUST } from "./data";

export type DirectionTheme = {
  bg: string;
  surface: string;
  surface2: string;
  text: string;
  muted: string;
  line: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  accent: string;
  displayClass: string;
  bodyClass: string;
  monoClass: string;
  radius: string;
  markRadius: string;
  cardShadow?: string;
  patternClass: string;
  logo: ReactNode;
  nav: string[];
};

export type DirectionContent = {
  id: string;
  label: string;
  kicker: string;
  title: ReactNode;
  description: string;
  heroVisual: ReactNode;
  palette: { name: string; hex: string; note: string }[];
  typeSpecimen: { display: string; body: string; mono: string };
  brandKicker: string;
  brandTitle: string;
  brandQuote: string;
  mascotLabel: string;
  footerNote: string;
};

function Wordmark({
  name,
  detail,
  className,
}: {
  name: string;
  detail: string;
  className: string;
}) {
  return (
    <span className="flex items-center gap-3">
      <span className={className}>{name}</span>
      <span className="hidden flex-col border-l border-current/20 pl-3 font-mono text-[0.42rem] uppercase leading-[1.5] tracking-[0.18em] opacity-55 sm:flex">
        <span>{detail}</span>
        <span>Digital store</span>
      </span>
    </span>
  );
}

export function CineLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="22" cy="22" r="14.5" stroke="currentColor" strokeOpacity="0.4" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <line
            key={angle}
            x1="22"
            y1="8"
            x2="22"
            y2="13"
            stroke="currentColor"
            strokeWidth="1.4"
            transform={`rotate(${angle} 22 22)`}
          />
        ))}
        <path d="M19 15.5 30 22l-11 6.5v-13Z" fill="currentColor" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Cine" : "Sala / Cine"}
        className={`font-display ${compact ? "text-xl" : "text-2xl"} leading-none tracking-[-0.03em]`}
      />
    </span>
  );
}

export function MuseoLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1" />
        <circle cx="22" cy="22" r="16.5" stroke="currentColor" strokeOpacity="0.35" />
        <text
          x="22"
          y="29"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Georgia, serif"
          fontSize="20"
          fontStyle="italic"
        >
          N
        </text>
        <circle cx="33" cy="13" r="1.6" fill="currentColor" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Museo" : "Museo / Colección"}
        className={`font-serif ${compact ? "text-xl" : "text-2xl"} leading-none tracking-[0.16em]`}
      />
    </span>
  );
}

export function PixelLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="10" height="10" />
        <rect x="4" y="17" width="10" height="10" />
        <rect x="4" y="30" width="10" height="10" />
        <rect x="17" y="17" width="10" height="10" />
        <rect x="30" y="4" width="10" height="10" />
        <rect x="30" y="17" width="10" height="10" />
        <rect x="30" y="30" width="10" height="10" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Pixel" : "Pixel / Digital"}
        className={`font-mono ${compact ? "text-lg" : "text-xl"} font-bold leading-none tracking-[-0.06em]`}
      />
    </span>
  );
}

export function ViniloLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="22" cy="22" r="15" stroke="currentColor" strokeOpacity="0.4" />
        <circle cx="22" cy="22" r="10" stroke="currentColor" strokeOpacity="0.25" />
        <circle cx="22" cy="22" r="4" fill="currentColor" />
        <path d="M22 4v5M22 35v5M4 22h5M35 22h5" stroke="currentColor" strokeOpacity="0.55" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Vinilo" : "Vinilo / Lado A"}
        className={`font-display ${compact ? "text-xl" : "text-2xl"} leading-none tracking-[-0.02em]`}
      />
    </span>
  );
}

export function AuroraLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <path d="M8 35 18 8l8 20 10-20" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8 35h28" stroke="currentColor" strokeOpacity="0.35" />
        <circle cx="33" cy="12" r="2" fill="currentColor" />
        <path d="M14 29h16" stroke="currentColor" strokeOpacity="0.25" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Aurora" : "Aurora / Glass"}
        className={`font-display ${compact ? "text-xl" : "text-2xl"} leading-none tracking-[-0.03em]`}
      />
    </span>
  );
}

export function SolarLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="8" stroke="currentColor" strokeWidth="1.6" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <line
            key={angle}
            x1="22"
            y1="4"
            x2="22"
            y2="9"
            stroke="currentColor"
            strokeWidth="2"
            transform={`rotate(${angle} 22 22)`}
          />
        ))}
        <path d="M18 26v-8l8 8v-8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Solar" : "Solar / Brutal"}
        className={`font-display ${compact ? "text-xl" : "text-2xl"} leading-none tracking-[0.03em]`}
      />
    </span>
  );
}

export function TropicoLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="17" r="7" fill="currentColor" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="22"
            y1="4"
            x2="22"
            y2="7"
            stroke="currentColor"
            strokeWidth="1.6"
            transform={`rotate(${angle} 22 17)`}
          />
        ))}
        <path d="M4 29c5-4 9-4 14 0s9 4 14 0 9-4 14 0" stroke="currentColor" strokeWidth="2" />
        <path d="M4 36c5-4 9-4 14 0s9 4 14 0 9-4 14 0" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.5" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Trópico" : "Trópico / Color"}
        className={`font-display ${compact ? "text-xl" : "text-2xl"} leading-none tracking-[-0.02em]`}
      />
    </span>
  );
}

export function CromoLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cromo-mark" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="34%" stopColor="#E2E8F0" />
            <stop offset="62%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </radialGradient>
        </defs>
        <circle cx="22" cy="22" r="19" fill="url(#cromo-mark)" stroke="currentColor" strokeOpacity="0.5" />
        <path d="M15 29V15l14 14V15" stroke="#0A0A0A" strokeWidth="2" strokeLinejoin="round" />
        <path d="M30 8l1.2 3.4L34 12l-2.8 1.2L30 16l-1.2-2.8L26 12l2.8-.6L30 8Z" fill="currentColor" />
      </svg>
      <Wordmark
        name="NØVIX"
        detail={compact ? "Cromo" : "Cromo / Y2K"}
        className={`font-display ${compact ? "text-xl" : "text-2xl"} italic leading-none tracking-[-0.03em]`}
      />
    </span>
  );
}

export function DirectionPage({
  theme,
  content,
}: {
  theme: DirectionTheme;
  content: DirectionContent;
}) {
  const cardStyle = {
    background: theme.surface,
    borderColor: theme.line,
    borderRadius: theme.radius,
    boxShadow: theme.cardShadow,
  };

  return (
    <main
      className={`min-h-screen ${theme.bodyClass}`}
      style={{ background: theme.bg, color: theme.text }}
    >
      <header className="border-b" style={{ borderColor: theme.line, background: theme.bg }}>
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/preview/estilos" aria-label="Volver a las direcciones">
            {theme.logo}
          </Link>
          <nav className="hidden items-center gap-5 lg:flex">
            {theme.nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                className={`${theme.monoClass} text-[0.55rem] uppercase tracking-[0.16em] transition hover:opacity-100`}
                style={{ color: theme.muted }}
              >
                {item}
              </a>
            ))}
          </nav>
          <a
            href="https://wa.me/573223193844?text=Hola%20N%C3%98VIX%2C%20quiero%20elegir%20una%20direcci%C3%B3n."
            target="_blank"
            rel="noreferrer"
            className={`${theme.monoClass} px-4 py-2.5 text-[0.52rem] uppercase tracking-[0.16em] transition hover:opacity-85`}
            style={{
              background: theme.primary,
              color: theme.onPrimary,
              borderRadius: theme.radius,
            }}
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section
        className={`relative overflow-hidden border-b ${theme.patternClass}`}
        style={{ borderColor: theme.line }}
      >
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
          <div>
            <p
              className={`${theme.monoClass} flex items-center gap-2 text-[0.52rem] uppercase tracking-[0.2em]`}
              style={{ color: theme.primary }}
            >
              <span className="inline-block h-1.5 w-1.5" style={{ background: theme.primary }} />
              {content.kicker}
            </p>
            <h1
              className={`${theme.displayClass} mt-5 text-[clamp(2.8rem,6.1vw,5.9rem)] uppercase leading-[0.88] tracking-[-0.035em]`}
            >
              {content.title}
            </h1>
            <p
              className="mt-5 max-w-xl text-[0.95rem] leading-relaxed"
              style={{ color: theme.muted }}
            >
              {content.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#planes"
                className={`${theme.monoClass} inline-flex h-12 items-center gap-2 px-5 text-[0.55rem] uppercase tracking-[0.16em] transition hover:opacity-85`}
                style={{
                  background: theme.primary,
                  color: theme.onPrimary,
                  borderRadius: theme.radius,
                }}
              >
                Sintoniza tu plan
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#catalogo"
                className={`${theme.monoClass} inline-flex h-12 items-center gap-2 border px-5 text-[0.55rem] uppercase tracking-[0.16em] transition hover:opacity-80`}
                style={{ borderColor: theme.line, color: theme.text, borderRadius: theme.radius }}
              >
                Ver catálogo
              </a>
            </div>
            <div
              className={`${theme.monoClass} mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-[0.46rem] uppercase tracking-[0.14em]`}
              style={{ borderColor: theme.line, color: theme.muted }}
            >
              {TRUST.map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span style={{ color: theme.secondary }}>+</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>{content.heroVisual}</div>
        </div>
      </section>

      <section id="paleta" className="border-b" style={{ borderColor: theme.line }}>
        <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.2em]`}
                style={{ color: theme.primary }}
              >
                01 / Paleta
              </p>
              <h2
                className={`${theme.displayClass} mt-2 text-[clamp(2rem,4vw,3.2rem)] uppercase leading-none tracking-[-0.03em]`}
              >
                Color de la dirección.
              </h2>
            </div>
            <p
              className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.14em]`}
              style={{ color: theme.muted }}
            >
              5 tokens · {content.label}
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {content.palette.map((swatch) => (
              <div
                key={swatch.hex}
                className="border p-3"
                style={{ borderColor: theme.line, borderRadius: theme.radius, background: theme.surface }}
              >
                <div className="h-20 w-full" style={{ background: swatch.hex }} />
                <p className={`${theme.monoClass} mt-3 text-[0.48rem] uppercase tracking-[0.14em]`}>
                  {swatch.name}
                </p>
                <p className={`${theme.monoClass} mt-1 text-[0.44rem] uppercase tracking-[0.1em]`} style={{ color: theme.muted }}>
                  {swatch.hex}
                </p>
                <p className={`${theme.monoClass} mt-1 text-[0.42rem] uppercase tracking-[0.1em]`} style={{ color: theme.muted }}>
                  {swatch.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tipografia" className="border-b" style={{ borderColor: theme.line }}>
        <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8">
          <p
            className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.2em]`}
            style={{ color: theme.primary }}
          >
            02 / Tipografía
          </p>
          <h2
            className={`${theme.displayClass} mt-2 text-[clamp(2rem,4vw,3.2rem)] uppercase leading-none tracking-[-0.03em]`}
          >
            Voz y lectura.
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="border p-5" style={{ borderColor: theme.line, borderRadius: theme.radius, background: theme.surface }}>
              <p className={`${theme.monoClass} text-[0.46rem] uppercase tracking-[0.16em]`} style={{ color: theme.muted }}>
                Display
              </p>
              <p className={`${theme.displayClass} mt-4 text-[clamp(3rem,5vw,4.5rem)] leading-none`}>Aa</p>
              <p className="mt-4 text-[0.82rem] leading-relaxed" style={{ color: theme.muted }}>
                {content.typeSpecimen.display}
              </p>
            </div>
            <div className="border p-5" style={{ borderColor: theme.line, borderRadius: theme.radius, background: theme.surface }}>
              <p className={`${theme.monoClass} text-[0.46rem] uppercase tracking-[0.16em]`} style={{ color: theme.muted }}>
                Body
              </p>
              <p className={`${theme.bodyClass} mt-4 text-[2.1rem] leading-tight`}>Aa</p>
              <p className="mt-4 text-[0.82rem] leading-relaxed" style={{ color: theme.muted }}>
                {content.typeSpecimen.body}
              </p>
            </div>
            <div className="border p-5" style={{ borderColor: theme.line, borderRadius: theme.radius, background: theme.surface }}>
              <p className={`${theme.monoClass} text-[0.46rem] uppercase tracking-[0.16em]`} style={{ color: theme.muted }}>
                Mono
              </p>
              <p className={`${theme.monoClass} mt-4 text-[2.1rem] leading-tight`}>Aa</p>
              <p className="mt-4 text-[0.82rem] leading-relaxed" style={{ color: theme.muted }}>
                {content.typeSpecimen.mono}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="planes" className="border-b" style={{ borderColor: theme.line }}>
        <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.2em]`}
                style={{ color: theme.primary }}
              >
                03 / Planes
              </p>
              <h2
                className={`${theme.displayClass} mt-2 text-[clamp(2rem,4vw,3.2rem)] uppercase leading-none tracking-[-0.03em]`}
              >
                Elige tu función.
              </h2>
            </div>
            <p className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.14em]`} style={{ color: theme.muted }}>
              Precios de referencia
            </p>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {PLANS.map((plan, index) => {
              const featured = index === 1;
              return (
                <div
                  key={plan.name}
                  className="flex flex-col border p-5"
                  style={{
                    borderColor: featured ? theme.primary : theme.line,
                    borderRadius: theme.radius,
                    background: featured ? theme.surface2 : theme.surface,
                    boxShadow: featured ? theme.cardShadow : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <p className={`${theme.monoClass} text-[0.46rem] uppercase tracking-[0.16em]`} style={{ color: theme.muted }}>
                      {plan.note}
                    </p>
                    {featured && (
                      <span
                        className={`${theme.monoClass} px-2 py-1 text-[0.42rem] uppercase tracking-[0.12em]`}
                        style={{ background: theme.primary, color: theme.onPrimary, borderRadius: theme.radius }}
                      >
                        Elegido
                      </span>
                    )}
                  </div>
                  <p className={`${theme.displayClass} mt-4 text-2xl uppercase tracking-[-0.02em]`}>{plan.name}</p>
                  <p className={`${theme.displayClass} mt-2 text-[2.4rem] leading-none tracking-[-0.03em]`}>{plan.price}</p>
                  <ul className="mt-5 space-y-2">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-[0.78rem]" style={{ color: theme.muted }}>
                        <span style={{ color: theme.primary }}>+</span>
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#catalogo"
                    className={`${theme.monoClass} mt-6 flex h-10 items-center justify-center text-[0.48rem] uppercase tracking-[0.14em]`}
                    style={{
                      background: featured ? theme.primary : "transparent",
                      color: featured ? theme.onPrimary : theme.text,
                      border: `1px solid ${featured ? theme.primary : theme.line}`,
                      borderRadius: theme.radius,
                    }}
                  >
                    Elegir plan
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="catálogo" className="border-b" style={{ borderColor: theme.line }}>
        <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.2em]`}
                style={{ color: theme.primary }}
              >
                04 / Catálogo
              </p>
              <h2
                className={`${theme.displayClass} mt-2 text-[clamp(2rem,4vw,3.2rem)] uppercase leading-none tracking-[-0.03em]`}
              >
                Señales disponibles.
              </h2>
            </div>
            <p className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.14em]`} style={{ color: theme.muted }}>
              06 servicios
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <div key={product.slug} className="border p-4" style={cardStyle}>
                <div className="flex items-center justify-between">
                  <span className={`${theme.monoClass} text-[0.44rem] uppercase tracking-[0.14em]`} style={{ color: theme.muted }}>
                    0{index + 1}
                  </span>
                  <span className={`${theme.monoClass} text-[0.44rem] uppercase tracking-[0.1em]`} style={{ color: theme.muted }}>
                    {product.price}
                  </span>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center text-base font-bold"
                    style={{ background: product.color, color: product.text, borderRadius: theme.markRadius }}
                  >
                    {product.mark}
                  </span>
                  <div>
                    <p className={`${theme.displayClass} text-[1.35rem] uppercase leading-none tracking-[-0.02em]`}>
                      {product.name}
                    </p>
                    <p className={`${theme.monoClass} mt-1.5 text-[0.44rem] uppercase tracking-[0.12em]`} style={{ color: theme.muted }}>
                      {product.note}
                    </p>
                  </div>
                </div>
                <div
                  className={`${theme.monoClass} mt-6 flex items-center justify-between border-t pt-3 text-[0.44rem] uppercase tracking-[0.14em]`}
                  style={{ borderColor: theme.line, color: theme.text }}
                >
                  Ver señal
                  <span style={{ color: theme.primary }}>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="marca" className="border-b" style={{ borderColor: theme.line, background: theme.surface }}>
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div
            className="relative flex h-[340px] items-center justify-center overflow-hidden border"
            style={{ borderColor: theme.primary, borderRadius: theme.radius, background: theme.bg }}
          >
            <div className="absolute inset-4 border" style={{ borderColor: theme.line }} />
            <MascotSignal className="relative h-[250px] w-auto" label="NØVA, mascota de NØVIX" />
            <span
              className={`${theme.monoClass} absolute bottom-4 left-5 text-[0.44rem] uppercase tracking-[0.18em]`}
              style={{ color: theme.secondary }}
            >
              {content.mascotLabel}
            </span>
          </div>
          <div>
            <p className={`${theme.monoClass} text-[0.5rem] uppercase tracking-[0.2em]`} style={{ color: theme.primary }}>
              {content.brandKicker}
            </p>
            <h2
              className={`${theme.displayClass} mt-3 text-[clamp(2.2rem,4.4vw,4rem)] uppercase leading-[0.94] tracking-[-0.03em]`}
            >
              {content.brandTitle}
            </h2>
            <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed" style={{ color: theme.muted }}>
              {content.brandQuote}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Pago validado por una persona", "Nunca pedimos contraseñas", "Soporte real por WhatsApp", "Activación el mismo día"].map(
                (item) => (
                  <span
                    key={item}
                    className={`${theme.monoClass} flex items-center gap-2 border px-3 py-2.5 text-[0.46rem] uppercase tracking-[0.12em]`}
                    style={{ borderColor: theme.line, borderRadius: theme.radius, color: theme.muted }}
                  >
                    <span style={{ color: theme.secondary }}>+</span>
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-8 lg:px-8">
          {theme.logo}
          <p className={`${theme.monoClass} text-[0.46rem] uppercase tracking-[0.14em]`} style={{ color: theme.muted }}>
            {content.footerNote}
          </p>
          <Link
            href="/preview/estilos"
            className={`${theme.monoClass} text-[0.48rem] uppercase tracking-[0.14em] transition hover:opacity-70`}
            style={{ color: theme.text }}
          >
            ← Todas las direcciones
          </Link>
        </div>
      </footer>
    </main>
  );
}
