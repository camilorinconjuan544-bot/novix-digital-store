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

function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="1" y2="1">
        {CHROME_STOPS.map(([offset, color]) => (
          <stop key={offset} offset={offset} stopColor={color} />
        ))}
      </linearGradient>
      <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f5ead7" />
        <stop offset="0.5" stopColor="#d8c3a5" />
        <stop offset="1" stopColor="#a88552" />
      </linearGradient>
      <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a5f3fc" />
        <stop offset="0.5" stopColor="#22d3ee" />
        <stop offset="1" stopColor="#0e7490" />
      </linearGradient>
      <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f9a8d4" />
        <stop offset="1" stopColor="#db2777" />
      </linearGradient>
      <linearGradient id={`${uid}-acid`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ecfccb" />
        <stop offset="0.5" stopColor="#a3e635" />
        <stop offset="1" stopColor="#65a30d" />
      </linearGradient>
      <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#a3e635" floodOpacity="0.26" />
      </filter>
    </defs>
  );
}

export function LuxeMark({ className, uid = "luxe" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Luxe">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <circle cx="100" cy="100" r="88" fill="#08080c" stroke={`url(#${uid}-gold)`} strokeWidth="2" />
        <circle cx="100" cy="100" r="78" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="1" strokeOpacity="0.55" />
        <path d="M100 16 L110 30 L100 44 L90 30 Z" fill={`url(#${uid}-chrome)`} />
        <text x="92" y="130" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="84" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" paintOrder="stroke">
          N
        </text>
        <text x="139" y="86" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="38" fill={`url(#${uid}-gold)`} stroke="#08080c" strokeWidth="1.5" paintOrder="stroke">
          Ø
        </text>
        <path d="M64 154 H136" stroke={`url(#${uid}-gold)`} strokeWidth="2" />
        <circle cx="100" cy="164" r="3" fill="#9f1239" />
        <path d="M30 170 L170 30" stroke="#9f1239" strokeWidth="1.5" strokeOpacity="0.45" />
        <path d="M54 54 L64 44" stroke={`url(#${uid}-gold)`} strokeWidth="1.5" strokeOpacity="0.7" />
        <path d="M146 146 L136 156" stroke={`url(#${uid}-gold)`} strokeWidth="1.5" strokeOpacity="0.7" />
      </g>
    </svg>
  );
}

export function ArcadeMark({ className, uid = "arcade" }: MarkProps) {
  const pixels = [
    [40, 36],
    [40, 52],
    [40, 68],
    [40, 84],
    [40, 100],
    [40, 116],
    [40, 132],
    [40, 148],
    [144, 36],
    [144, 52],
    [144, 68],
    [144, 84],
    [144, 100],
    [144, 116],
    [144, 132],
    [144, 148],
    [56, 36],
    [72, 52],
    [88, 68],
    [104, 84],
    [120, 100],
    [136, 116],
    [136, 132],
    [136, 148],
  ];

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Arcade">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <rect x="10" y="10" width="180" height="180" rx="26" fill="#08080c" stroke={`url(#${uid}-cyan)`} strokeWidth="2" />
        <rect x="18" y="18" width="164" height="164" rx="20" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
        {pixels.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="16" height="16" fill={`url(#${uid}-cyan)`} />
        ))}
        <rect x="56" y="36" width="16" height="16" fill={`url(#${uid}-acid)`} />
        <rect x="136" y="148" width="16" height="16" fill={`url(#${uid}-pink)`} />
        <rect x="40" y="36" width="16" height="16" fill="#ffffff" fillOpacity="0.35" />
        <path d="M28 170 H172" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeDasharray="4 6" />
        <rect x="154" y="28" width="8" height="8" fill={`url(#${uid}-pink)`} />
        <rect x="166" y="28" width="8" height="8" fill={`url(#${uid}-pink)`} />
        <rect x="154" y="40" width="8" height="8" fill={`url(#${uid}-pink)`} />
        <rect x="166" y="40" width="8" height="8" fill={`url(#${uid}-acid)`} />
      </g>
    </svg>
  );
}

export function TagMark({ className, uid = "tag" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Tag">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <g transform="rotate(-7 100 100)">
          <rect x="14" y="54" width="172" height="92" rx="12" fill="#08080c" stroke={`url(#${uid}-acid)`} strokeWidth="3" />
          <text x="100" y="116" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="46" letterSpacing="-1" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" paintOrder="stroke">
            NØVIX
          </text>
          <path d="M30 130 H170" stroke={`url(#${uid}-pink)`} strokeWidth="5" strokeLinecap="round" />
          <path d="M30 130 L22 138 M170 130 L178 138" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
          <path d="M150 62 L156 74 L168 76 L158 86 L160 100 L150 92 L140 100 L142 86 L132 76 L144 74 Z" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="34" cy="68" r="2.5" fill={`url(#${uid}-pink)`} />
          <circle cx="42" cy="58" r="1.8" fill={`url(#${uid}-pink)`} />
          <circle cx="50" cy="66" r="1.2" fill={`url(#${uid}-pink)`} />
          <path d="M30 44 L38 36" stroke={`url(#${uid}-acid)`} strokeWidth="2" strokeLinecap="round" />
          <path d="M42 40 L50 32" stroke={`url(#${uid}-acid)`} strokeWidth="2" strokeLinecap="round" />
          <path d="M158 148 L166 156" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeLinecap="round" />
          <path d="M168 140 L176 148" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function MonolithMark({ className, uid = "monolith" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Monolith">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <rect x="10" y="10" width="180" height="180" fill="#0a0a0a" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.5" />
        <path d="M30 34 H66 V166 H30 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" />
        <path d="M134 34 H170 V166 H134 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" />
        <path d="M66 34 H96 L170 166 H140 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" />
        <path d="M74 34 H90 L164 166 H148 Z" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="1.5" />
        <rect x="40" y="58" width="18" height="6" fill="#08080c" />
        <rect x="40" y="88" width="18" height="6" fill="#08080c" />
        <rect x="40" y="118" width="18" height="6" fill="#08080c" />
        <rect x="142" y="58" width="18" height="6" fill="#08080c" />
        <rect x="142" y="88" width="18" height="6" fill="#08080c" />
        <rect x="142" y="118" width="18" height="6" fill="#08080c" />
        <path d="M24 178 H176" stroke={`url(#${uid}-acid)`} strokeWidth="3" />
        <circle cx="176" cy="178" r="4" fill={`url(#${uid}-pink)`} />
        <circle cx="24" cy="22" r="2" fill="#ffffff" fillOpacity="0.35" />
        <circle cx="176" cy="22" r="2" fill="#ffffff" fillOpacity="0.35" />
        <circle cx="24" cy="178" r="2" fill="#ffffff" fillOpacity="0.35" />
      </g>
    </svg>
  );
}
