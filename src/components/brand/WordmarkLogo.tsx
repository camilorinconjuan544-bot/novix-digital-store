import { clsx } from "clsx";

type Tone = "dark" | "light";

const PALETTES = {
  dark: {
    wordmark: [
      ["0", "#ff2e8b"],
      ["0.14", "#ff4fae"],
      ["0.3", "#ffffff"],
      ["0.46", "#fbf7ff"],
      ["0.62", "#e9dcff"],
      ["0.8", "#c4b5fd"],
      ["1", "#a78bfa"],
    ],
    magenta: ["#ff2e8b", "#d946ef", "#a855f7"],
    cyan: ["#22d3ee", "#38bdf8", "#0ea5e9"],
    rule: "#ffffff",
    ruleOpacity: "0.22",
    tagline: "#f5f5f5",
    glow: "0.35",
    cyanGlow: "0.22",
  },
  light: {
    wordmark: [
      ["0", "#e11d74"],
      ["0.14", "#ff4fae"],
      ["0.3", "#111827"],
      ["0.46", "#111827"],
      ["0.62", "#6d28d9"],
      ["0.8", "#8b5cf6"],
      ["1", "#a78bfa"],
    ],
    magenta: ["#e11d74", "#c026d3", "#7c3aed"],
    cyan: ["#0284c7", "#0ea5e9", "#06b6d4"],
    rule: "#111827",
    ruleOpacity: "0.2",
    tagline: "#111827",
    glow: "0.18",
    cyanGlow: "0.12",
  },
} as const;

function gradientStops(stops: readonly (readonly [string, string])[]) {
  return stops.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />);
}

export function WordmarkLogo({
  className,
  tagline = false,
  tone = "dark",
}: {
  className?: string;
  tagline?: boolean;
  tone?: Tone;
}) {
  const p = PALETTES[tone];
  const id = (name: string) => `${name}-${tone}`;

  return (
    <svg
      viewBox={tagline ? "0 0 1400 410" : "0 0 1400 355"}
      className={clsx("overflow-visible", className)}
      role="img"
      aria-label="NOVIX — Tu entretenimiento. Sin límites."
    >
      <defs>
        <linearGradient id={id("wordmark-fill")} gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="840" y2="0">
          {gradientStops(p.wordmark)}
        </linearGradient>
        <linearGradient id={id("wordmark-magenta")} gradientUnits="userSpaceOnUse" x1="840" y1="80" x2="1160" y2="310">
          <stop offset="0" stopColor={p.magenta[0]} />
          <stop offset="0.55" stopColor={p.magenta[1]} />
          <stop offset="1" stopColor={p.magenta[2]} />
        </linearGradient>
        <linearGradient id={id("wordmark-cyan")} gradientUnits="userSpaceOnUse" x1="1160" y1="80" x2="840" y2="310">
          <stop offset="0" stopColor={p.cyan[0]} />
          <stop offset="0.55" stopColor={p.cyan[1]} />
          <stop offset="1" stopColor={p.cyan[2]} />
        </linearGradient>
        <filter id={id("wordmark-glow")} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor={p.magenta[0]} floodOpacity={p.glow} />
          <feDropShadow dx="0" dy="0" stdDeviation="18" floodColor={p.cyan[0]} floodOpacity={p.cyanGlow} />
        </filter>
        <filter id={id("wordmark-x-glow")} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" floodColor={p.magenta[1]} floodOpacity={p.glow} />
        </filter>
      </defs>

      <g filter={`url(#${id("wordmark-glow")})`}>
        <text
          x="80"
          y="300"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="300"
          letterSpacing="-10"
          fill={`url(#${id("wordmark-fill")})`}
          textLength="760"
          lengthAdjust="spacingAndGlyphs"
        >
          NOVI
        </text>

        <g filter={`url(#${id("wordmark-x-glow")})`}>
          <path d="M840 80 L940 80 L1160 310 L1060 310 Z" fill={`url(#${id("wordmark-magenta")})`} />
          <path d="M1060 80 L1160 80 L940 310 L840 310 Z" fill={`url(#${id("wordmark-cyan")})`} />
          <path d="M1000 166 L1014 190 L1038 200 L1014 210 L1000 234 L986 210 L962 200 L986 190 Z" fill="#ffffff" opacity="0.86" />
        </g>

        <path d="M80 335 H1160" stroke={p.rule} strokeOpacity={p.ruleOpacity} strokeWidth="2" />
      </g>

      {tagline && (
        <text
          x="700"
          y="392"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="30"
          letterSpacing="9"
          fill={p.tagline}
          fillOpacity="0.88"
          textLength="1180"
          lengthAdjust="spacing"
        >
          TU ENTRETENIMIENTO. SIN LÍMITES.
        </text>
      )}
    </svg>
  );
}

export function WordmarkIsotope({ className, tone = "dark" }: { className?: string; tone?: Tone }) {
  const p = PALETTES[tone];
  const id = (name: string) => `${name}-${tone}`;

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="NOVIX">
      <defs>
        <linearGradient id={id("wordmark-iso-magenta")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.magenta[0]} />
          <stop offset="1" stopColor={p.magenta[2]} />
        </linearGradient>
        <linearGradient id={id("wordmark-iso-cyan")} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.cyan[0]} />
          <stop offset="1" stopColor={p.cyan[2]} />
        </linearGradient>
      </defs>
      <path d="M18 14 H32 L82 86 H68 Z" fill={`url(#${id("wordmark-iso-magenta")})`} />
      <path d="M68 14 H82 L32 86 H18 Z" fill={`url(#${id("wordmark-iso-cyan")})`} />
      <path d="M44 38 H56 L64 52 H52 Z" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}
