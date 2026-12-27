import { clsx } from "clsx";

type Tone = "dark" | "light";

const PALETTES = {
  dark: {
    gold: ["#FFF4C2", "#E8C96A", "#A78BFA", "#8A5A12"],
    deep: "#2A0B08",
    cream: "#E8E6EA",
    engrave: "#7A5A12",
    shadow: "rgba(139,92,246,0.28)",
  },
  light: {
    gold: ["#8A5A12", "#B8860B", "#A78BFA", "#5C3A00"],
    deep: "#2E1065",
    cream: "#2E1065",
    engrave: "#6B4A00",
    shadow: "rgba(76,29,149,0.18)",
  },
} as const;

const RAYS = Array.from({ length: 16 }, (_, index) => {
  const angle = (index * Math.PI * 2) / 16 - Math.PI / 2;
  const inner = index % 2 === 0 ? 31 : 29;
  const outer = index % 2 === 0 ? 48 : 42;
  return {
    x1: 104 + Math.cos(angle) * inner,
    y1: 82 + Math.sin(angle) * inner,
    x2: 104 + Math.cos(angle) * outer,
    y2: 82 + Math.sin(angle) * outer,
    width: index % 2 === 0 ? 2.6 : 1.8,
  };
});

function Crest({
  className,
  tone = "dark",
  uid = "crest",
  x = 0,
  y = 0,
  width = 160,
  height = 160,
}: {
  className?: string;
  tone?: Tone;
  uid?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  const p = PALETTES[tone];
  const goldId = `novix-gold-${uid}-${tone}`;
  const sunId = `novix-sun-${uid}-${tone}`;

  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox="0 0 160 160"
      className={className}
      role="img"
      aria-label="NOVIX"
    >
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.gold[0]} />
          <stop offset="0.38" stopColor={p.gold[1]} />
          <stop offset="0.7" stopColor={p.gold[2]} />
          <stop offset="1" stopColor={p.gold[3]} />
        </linearGradient>
        <radialGradient id={sunId} cx="0.38" cy="0.32" r="0.72">
          <stop offset="0" stopColor={p.gold[0]} />
          <stop offset="0.5" stopColor={p.gold[2]} />
          <stop offset="1" stopColor={p.gold[3]} />
        </radialGradient>
      </defs>

      <g fill={`url(#${goldId})`}>
        <path d="M88 8C42 12 12 44 12 82c0 40 30 70 74 72-28-18-42-42-42-72 0-30 14-56 44-74Z" />
        <path d="M86 154c8 7 18 5 23-2 3-5 2-11-3-14 4 1 7 4 7 8 0 8-8 12-17 11Z" opacity="0.9" />
      </g>

      <g fill="none" stroke={`url(#${goldId})`} strokeWidth="3" strokeLinecap="round">
        <path d="M88 8c7-7 17-6 22 1 4 6 1 13-5 15" />
        <path d="M12 82c-8-6-9-16-2-22 6-5 14-2 16 5" />
        <path d="M86 154c5 8 16 9 22 2 4-5 3-11-2-15" />
        <path d="M30 70c14 14 16 38 4 56" opacity="0.55" strokeWidth="1.8" />
        <path d="M48 48c10 12 12 30 4 44" opacity="0.35" strokeWidth="1.5" />
      </g>

      <g stroke={`url(#${goldId})`} strokeLinecap="round">
        {RAYS.map((ray, index) => (
          <line
            key={index}
            x1={ray.x1}
            y1={ray.y1}
            x2={ray.x2}
            y2={ray.y2}
            strokeWidth={ray.width}
          />
        ))}
      </g>

      <circle cx="104" cy="82" r="29" fill={`url(#${sunId})`} stroke={`url(#${goldId})`} strokeWidth="3" />
      <circle cx="104" cy="82" r="20" fill={p.deep} stroke={`url(#${goldId})`} strokeWidth="1.5" />
      <path d="M98 70l18 12-18 12Z" fill={`url(#${goldId})`} />

      <g fill={`url(#${goldId})`}>
        <circle cx="58" cy="62" r="3.4" />
        <circle cx="54" cy="118" r="2.8" />
        <circle cx="72" cy="142" r="2" />
        <circle cx="39" cy="96" r="2" />
      </g>
      <g fill="none" stroke={p.engrave} strokeWidth="1" opacity="0.45">
        <path d="M66 38c9 8 14 20 14 32" />
        <path d="M44 108c10-8 18-20 21-34" />
      </g>
    </svg>
  );
}

export function WordmarkLogo({
  className,
  tagline = false,
  tone = "dark",
  layout = "horizontal",
}: {
  className?: string;
  tagline?: boolean;
  tone?: Tone;
  layout?: "horizontal" | "stacked";
}) {
  const p = PALETTES[tone];
  const id = (name: string) => `novix-${name}-${tone}`;

  if (layout === "stacked") {
    return (
      <svg
        viewBox="0 0 320 420"
        className={clsx("overflow-visible", className)}
        role="img"
        aria-label="NØVIX — Tu entretenimiento. Sin límites."
      >
        <defs>
          <linearGradient id={id("word-gold")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={p.gold[0]} />
            <stop offset="0.4" stopColor={p.gold[1]} />
            <stop offset="0.72" stopColor={p.gold[2]} />
            <stop offset="1" stopColor={p.gold[3]} />
          </linearGradient>
        </defs>
        <Crest x={80} y={0} width={160} height={160} tone={tone} uid="stack" />
        <text
          x="160"
          y="322"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="62"
          letterSpacing="4"
          fill={`url(#${id("word-gold")})`}
          textLength="250"
          lengthAdjust="spacingAndGlyphs"
        >
          NØVIX
        </text>
        {tagline && (
          <text
            x="160"
            y="366"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="13"
            letterSpacing="5"
            fill={p.cream}
            fillOpacity="0.78"
            textLength="250"
            lengthAdjust="spacing"
          >
            TU ENTRETENIMIENTO. SIN LÍMITES.
          </text>
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 160"
      className={clsx("overflow-visible", className)}
      role="img"
      aria-label="NØVIX — Tu entretenimiento. Sin límites."
    >
      <defs>
        <linearGradient id={id("word-gold")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.gold[0]} />
          <stop offset="0.4" stopColor={p.gold[1]} />
          <stop offset="0.72" stopColor={p.gold[2]} />
          <stop offset="1" stopColor={p.gold[3]} />
        </linearGradient>
      </defs>
      <Crest x={0} y={0} width={160} height={160} tone={tone} uid="word" />
      <text
        x="190"
        y="112"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="94"
        letterSpacing="5"
        fill={`url(#${id("word-gold")})`}
        textLength="400"
        lengthAdjust="spacingAndGlyphs"
      >
        NØVIX
      </text>
      {tagline && (
        <text
          x="190"
          y="145"
          fontFamily="var(--font-mono), monospace"
          fontSize="14"
          letterSpacing="6"
          fill={p.cream}
          fillOpacity="0.78"
          textLength="390"
          lengthAdjust="spacing"
        >
          TU ENTRETENIMIENTO. SIN LÍMITES.
        </text>
      )}
    </svg>
  );
}

export function WordmarkIsotope({ className, tone = "dark" }: { className?: string; tone?: Tone }) {
  return <Crest className={className} tone={tone} uid="isotope" />;
}
