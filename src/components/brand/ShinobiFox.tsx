type MarkProps = {
  className?: string;
  uid?: string;
};

const CHROME_STOPS = [
  ["0", "#ffffff"],
  ["0.14", "#f8fafc"],
  ["0.32", "#cbd5e1"],
  ["0.48", "#64748b"],
  ["0.6", "#e2e8f0"],
  ["0.78", "#94a3b8"],
  ["1", "#f8fafc"],
] as const;

/**
 * Versión de 16–48 px: fondo oscuro, cabeza clara, ojos cian y tajo rosa.
 * Sin degradados para que el favicon no dependa de un viewport grande.
 */
export function ShinobiFoxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="45" height="45" rx="11" fill="#0A0A0A" />
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="9"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="1.5"
        opacity="0.9"
      />
      <path
        d="M10 22 L14 10 L20 15 L24 7 L28 15 L34 10 L38 22 L34 35 L24 42 L14 35 Z"
        fill="#CBD5E1"
        stroke="#0A0A0A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 13 L18 16 L14 20 Z" fill="#F472B6" />
      <path d="M34 13 L30 16 L34 20 Z" fill="#F472B6" />
      <path d="M15 26 L22 25 L21 30 L16 31 Z" fill="#06B6D4" />
      <path d="M26 25 L33 26 L32 31 L27 30 Z" fill="#06B6D4" />
      <path d="M22 33 L26 33 L24 36 Z" fill="#0A0A0A" />
      <path d="M8 36 L40 14" stroke="#F472B6" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 36 L40 14" stroke="#FFFFFF" strokeWidth="0.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

/** Marca principal para previews, OG y piezas grandes. */
export function ShinobiFoxMark({ className, uid = "shinobi" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Shinobi Fox NØVIX">
      <defs>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="1" y2="1">
          {CHROME_STOPS.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5f3fc" />
          <stop offset="0.5" stopColor="#06b6d4" />
          <stop offset="1" stopColor="#0e7490" />
        </linearGradient>
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#7c3aed" floodOpacity="0.5" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-glow)`}>
        <path
          d="M32 64 L66 18 L94 40 L108 10 L126 40 L168 64 L148 130 L100 184 L52 130 Z"
          fill="#0a0a0a"
          stroke="#7c3aed"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M52 68 L76 34 L96 52 L108 28 L122 52 L148 68 L132 118 L100 156 L68 118 Z"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M56 70 L144 64 L140 84 L60 90 Z" fill="#0a0a0a" />
        <rect x="76" y="68" width="48" height="14" rx="2" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="1.5" />
        <circle cx="100" cy="75" r="5" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
        <line x1="96" y1="79" x2="104" y2="71" stroke="#0a0a0a" strokeWidth="1.5" />
        <path d="M64 94 L136 88 L130 112 L70 118 Z" fill="#0a0a0a" />
        <path d="M70 100 L92 98" stroke={`url(#${uid}-cyan)`} strokeWidth="2" />
        <path d="M108 98 L130 96" stroke={`url(#${uid}-cyan)`} strokeWidth="2" />
        <path d="M36 124 L164 44" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M40 130 L160 50" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M164 44 L176 40 L170 52 Z" fill={`url(#${uid}-pink)`} />
      </g>
    </svg>
  );
}
