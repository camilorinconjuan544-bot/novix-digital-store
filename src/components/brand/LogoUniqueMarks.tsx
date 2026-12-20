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
      <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f9a8d4" />
        <stop offset="1" stopColor="#db2777" />
      </linearGradient>
      <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a5f3fc" />
        <stop offset="0.5" stopColor="#06b6d4" />
        <stop offset="1" stopColor="#0e7490" />
      </linearGradient>
      <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#a3e635" floodOpacity="0.3" />
      </filter>
    </defs>
  );
}

export function PrismMark({ className, uid = "prism" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Prisma">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M100 6 L176 50 L158 140 L100 194 L42 140 L24 50 Z" fill="#08080c" stroke={`url(#${uid}-acid)`} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M56 60 L70 20 L92 44 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M144 60 L130 20 L108 44 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M52 66 L84 22 L100 46 L116 22 L148 66 L132 120 L100 158 L68 120 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M62 80 L138 74 L133 98 L67 104 Z" fill="#08080c" />
        <path d="M72 87 L94 85" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="round" />
        <path d="M106 85 L128 83" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="round" />
        <path d="M94 112 L106 112 L100 123 Z" fill="#08080c" />
        <path d="M68 48 L78 28 L88 45 Z" fill={`url(#${uid}-pink)`} />
        <path d="M132 48 L122 28 L112 45 Z" fill={`url(#${uid}-pink)`} />
        <path d="M34 168 L166 32" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M36 172 L164 36" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function LoopMark({ className, uid = "loop" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Loop">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M32 56 L44 12 L66 40 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" strokeLinejoin="round" />
        <path d="M168 56 L156 12 L134 40 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" strokeLinejoin="round" />
        <path d="M44 160 V44 L156 160 V44" fill="none" stroke="#08080c" strokeWidth="30" strokeLinejoin="miter" strokeLinecap="square" />
        <path d="M44 160 V44 L156 160 V44" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="21" strokeLinejoin="miter" strokeLinecap="square" />
        <path d="M50 58 L50 132" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" />
        <path d="M150 58 L150 132" stroke="#0a0a0a" strokeOpacity="0.25" strokeWidth="3" />
        <circle cx="100" cy="102" r="7" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="3" />
        <path d="M34 176 L166 24" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M38 180 L162 28" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function TapeMark({ className, uid = "tape" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Tape">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M46 50 L58 12 L82 42 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" strokeLinejoin="round" />
        <path d="M154 50 L142 12 L118 42 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" strokeLinejoin="round" />
        <rect x="26" y="46" width="148" height="116" rx="18" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="3" />
        <rect x="44" y="64" width="112" height="54" rx="5" fill="#0d0f13" stroke={`url(#${uid}-chrome)`} strokeWidth="1.5" />
        <circle cx="74" cy="91" r="15" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" />
        <circle cx="126" cy="91" r="15" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" />
        <circle cx="74" cy="91" r="5" fill="#08080c" />
        <circle cx="126" cy="91" r="5" fill="#08080c" />
        <path d="M94 82 L114 94 L94 106 Z" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M44 134 H156" stroke={`url(#${uid}-chrome)`} strokeWidth="2" />
        <text x="100" y="151" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="17" letterSpacing="3" fill={`url(#${uid}-chrome)`}>
          NØVIX
        </text>
        <path d="M32 176 L168 24" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function KeyMark({ className, uid = "key" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Key">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M58 32 L48 4 L82 22 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M142 32 L152 4 L118 22 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M100 10 C60 10 28 42 28 82 C28 110 44 132 68 144 L56 188 H144 L132 144 C156 132 172 110 172 82 C172 42 140 10 100 10 Z" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="100" cy="82" r="48" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="3" />
        <text x="100" y="102" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="52" letterSpacing="-3" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" paintOrder="stroke">
          NØ
        </text>
        <path d="M100 124 V174" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="round" />
        <path d="M44 164 L156 34" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M48 168 L154 38" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}
