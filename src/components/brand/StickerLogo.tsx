import { clsx } from "clsx";

const CHROME_STOPS = [
  ["0", "#ffffff"],
  ["0.12", "#f8fafc"],
  ["0.3", "#cbd5e1"],
  ["0.46", "#64748b"],
  ["0.58", "#e2e8f0"],
  ["0.76", "#94a3b8"],
  ["1", "#f8fafc"],
] as const;

function Star({ cx, cy, outer, inner, className }: { cx: number; cy: number; outer: number; inner: number; className?: string }) {
  const points = Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = ((index * 36 - 90) * Math.PI) / 180;
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
  }).join(" ");
  return <polygon points={points} className={className} />;
}

export function StickerLogo({ className, title = "NØVIX" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      className={clsx("overflow-visible", className)}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="sticker-chrome" x1="0" y1="0" x2="1" y2="1">
          {CHROME_STOPS.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id="sticker-acid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecfccb" />
          <stop offset="0.45" stopColor="#a3e635" />
          <stop offset="1" stopColor="#65a30d" />
        </linearGradient>
        <linearGradient id="sticker-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <filter id="sticker-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#a3e635" floodOpacity="0.55" />
        </filter>
        <filter id="sticker-star-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#a3e635" floodOpacity="0.65" />
        </filter>
      </defs>

      <g transform="rotate(-7 210 130)" filter="url(#sticker-glow)">
        <path d="M30 34 L56 10" stroke="url(#sticker-pink)" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 42 L76 18" stroke="url(#sticker-pink)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="68" cy="72" r="4.5" fill="url(#sticker-pink)" />
        <circle cx="86" cy="57" r="3.5" fill="url(#sticker-pink)" />

        <rect x="36" y="40" width="348" height="184" rx="30" fill="#0a0a0c" stroke="#08080c" strokeWidth="12" />
        <rect x="36" y="40" width="348" height="184" rx="30" fill="none" stroke="url(#sticker-acid)" strokeWidth="9" />
        <rect x="40" y="44" width="340" height="176" rx="26" fill="none" stroke="#f4ffd0" strokeOpacity="0.65" strokeWidth="1.2" />

        <text
          x="210"
          y="150"
          textAnchor="middle"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="70"
          fontStyle="italic"
          letterSpacing="-3"
          fill="url(#sticker-chrome)"
          stroke="#08080c"
          strokeWidth="4"
          paintOrder="stroke"
          textLength="260"
          lengthAdjust="spacingAndGlyphs"
        >
          NØVIX
        </text>

        <g filter="url(#sticker-star-glow)">
          <Star cx={334} cy={52} outer={39} inner={16} className="fill-[#a3e635] stroke-[#08080c] stroke-[3px]" />
          <path d="M320 38 L348 66" stroke="#ecfccb" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        </g>

        <path d="M352 210 L378 184" stroke="url(#sticker-pink)" strokeWidth="5" strokeLinecap="round" />
        <path d="M370 222 L396 196" stroke="url(#sticker-pink)" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function StickerIsotope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="NØVIX">
      <defs>
        <linearGradient id="sticker-iso-acid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecfccb" />
          <stop offset="0.45" stopColor="#a3e635" />
          <stop offset="1" stopColor="#65a30d" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="24" fill="#0a0a0c" stroke="url(#sticker-iso-acid)" strokeWidth="5" />
      <Star cx={50} cy={48} outer={34} inner={14} className="fill-[#a3e635] stroke-[#08080c] stroke-[3px]" />
      <path d="M20 80 L36 64" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
      <circle cx="78" cy="76" r="4" fill="#f472b6" />
    </svg>
  );
}
