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
      <linearGradient id={`${uid}-acid`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ecfccb" />
        <stop offset="0.5" stopColor="#a3e635" />
        <stop offset="1" stopColor="#65a30d" />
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
      <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f5ead7" />
        <stop offset="0.5" stopColor="#d8c3a5" />
        <stop offset="1" stopColor="#a88552" />
      </linearGradient>
      <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#a3e635" floodOpacity="0.28" />
      </filter>
    </defs>
  );
}

export function EyeMark({ className, uid = "eye" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Eye">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M18 100 Q100 24 182 100 Q100 176 18 100 Z" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="4" strokeLinejoin="round" />
        <path d="M28 100 Q100 38 172 100" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="44" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" />
        <circle cx="100" cy="100" r="32" fill="#0d0f13" stroke={`url(#${uid}-cyan)`} strokeWidth="2" />
        <path d="M88 78 V122 L112 78 V122" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="7" strokeLinejoin="miter" strokeLinecap="square" />
        <circle cx="100" cy="100" r="4" fill={`url(#${uid}-acid)`} />
        <path d="M24 166 L176 34" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M30 170 L170 38" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" strokeLinecap="round" />
        <path d="M42 62 L52 52" stroke={`url(#${uid}-acid)`} strokeWidth="2" strokeLinecap="round" />
        <path d="M158 138 L148 148" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function TotemMark({ className, uid = "totem" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Totem">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M58 48 L44 8 L84 30 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M142 48 L156 8 L116 30 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M100 12 L158 42 V138 L100 192 L42 138 V42 Z" fill="#08080c" stroke={`url(#${uid}-gold)`} strokeWidth="3" strokeLinejoin="round" />
        <path d="M58 62 H142 L150 78 V132 L100 162 L50 132 V78 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <rect x="64" y="80" width="72" height="18" rx="2" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="2" />
        <rect x="70" y="85" width="18" height="6" fill="#08080c" />
        <rect x="112" y="85" width="18" height="6" fill="#08080c" />
        <path d="M92 106 L108 106 L100 120 Z" fill="#08080c" />
        <path d="M74 130 Q100 148 126 130 L120 142 Q100 154 80 142 Z" fill="#08080c" />
        <path d="M84 132 L90 142 L96 132 Z" fill={`url(#${uid}-chrome)`} />
        <path d="M104 132 L110 142 L116 132 Z" fill={`url(#${uid}-chrome)`} />
        <path d="M58 50 L70 30 L82 44 Z" fill={`url(#${uid}-pink)`} />
        <path d="M142 50 L130 30 L118 44 Z" fill={`url(#${uid}-pink)`} />
        <rect x="34" y="72" width="8" height="16" fill={`url(#${uid}-chrome)`} />
        <rect x="34" y="100" width="8" height="16" fill={`url(#${uid}-chrome)`} />
        <rect x="34" y="128" width="8" height="16" fill={`url(#${uid}-chrome)`} />
        <rect x="158" y="72" width="8" height="16" fill={`url(#${uid}-chrome)`} />
        <rect x="158" y="100" width="8" height="16" fill={`url(#${uid}-chrome)`} />
        <rect x="158" y="128" width="8" height="16" fill={`url(#${uid}-chrome)`} />
        <path d="M28 176 L172 24" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function SparkMark({ className, uid = "spark" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Spark">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M100 8 L116 84 L192 100 L116 116 L100 192 L84 116 L8 100 L84 84 Z" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 34 L110 90 L166 100 L110 110 L100 166 L90 110 L34 100 L90 90 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M100 62 L106 94 L138 100 L106 106 L100 138 L94 106 L62 100 L94 94 Z" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="100" cy="100" r="8" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="2" />
        <path d="M24 176 L176 24" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M100 14 V30" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="170" cy="42" r="3" fill={`url(#${uid}-pink)`} />
      </g>
    </svg>
  );
}

export function KnotMark({ className, uid = "knot" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Knot">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <g transform="rotate(-22 100 100)">
          <rect x="24" y="64" width="108" height="72" rx="36" fill="none" stroke="#08080c" strokeWidth="22" />
          <rect x="24" y="64" width="108" height="72" rx="36" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="12" />
        </g>
        <g transform="rotate(22 100 100)">
          <rect x="68" y="64" width="108" height="72" rx="36" fill="none" stroke="#08080c" strokeWidth="22" />
          <rect x="68" y="64" width="108" height="72" rx="36" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="12" />
        </g>
        <circle cx="100" cy="100" r="10" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="3" />
        <circle cx="100" cy="100" r="3" fill={`url(#${uid}-pink)`} />
        <path d="M30 174 L170 26" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M34 178 L166 30" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1" strokeLinecap="round" />
        <circle cx="164" cy="48" r="3" fill={`url(#${uid}-acid)`} />
      </g>
    </svg>
  );
}
