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
      <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#a3e635" floodOpacity="0.28" />
      </filter>
    </defs>
  );
}

export function MonoMark({ className, uid = "mono" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Mono">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M100 6 L178 50 V150 L100 194 L22 150 V50 Z" fill="#08080c" stroke={`url(#${uid}-acid)`} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M34 64 H166" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
        <text x="100" y="129" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="86" letterSpacing="-5" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="4" paintOrder="stroke">
          NØ
        </text>
        <path d="M46 150 H154" stroke={`url(#${uid}-acid)`} strokeWidth="3" />
        <circle cx="154" cy="150" r="4" fill={`url(#${uid}-pink)`} />
        <path d="M26 174 L174 26" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeOpacity="0.55" />
      </g>
    </svg>
  );
}

export function PulseMark({ className, uid = "pulse" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Pulse">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <rect x="10" y="10" width="180" height="180" rx="40" fill="#08080c" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" />
        <path d="M44 52 V148 L156 52 V148" fill="none" stroke="#08080c" strokeWidth="26" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M44 52 V148 L156 52 V148" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M48 62 V138" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <path d="M152 62 V138" stroke="#08080c" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <circle cx="100" cy="100" r="7" fill={`url(#${uid}-pink)`} stroke="#08080c" strokeWidth="3" />
        <circle cx="44" cy="52" r="3" fill="#ffffff" />
        <circle cx="156" cy="52" r="3" fill="#ffffff" />
        <path d="M34 168 H166" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" />
        <rect x="154" y="165" width="12" height="6" fill={`url(#${uid}-acid)`} />
      </g>
    </svg>
  );
}

export function DiscMark({ className, uid = "disc" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Disc">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <circle cx="100" cy="100" r="86" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="4" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#ffffff" strokeOpacity="0.10" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="38" fill="#0d0f13" stroke={`url(#${uid}-chrome)`} strokeWidth="2" />
        <path d="M100 14 A86 86 0 0 1 186 100" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="3" strokeLinecap="round" />
        <text x="100" y="114" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="34" letterSpacing="-2" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="2" paintOrder="stroke">
          NØ
        </text>
        <circle cx="100" cy="100" r="3" fill={`url(#${uid}-pink)`} />
        <path d="M26 174 L174 26" stroke={`url(#${uid}-pink)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M30 178 L170 30" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" strokeLinecap="round" />
        <circle cx="176" cy="48" r="3" fill={`url(#${uid}-acid)`} />
      </g>
    </svg>
  );
}

export function FrameMark({ className, uid = "frame" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Frame">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <rect x="12" y="12" width="176" height="176" rx="28" fill="#08080c" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" />
        <path d="M42 42 H70 M42 42 V70" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="square" />
        <path d="M158 42 H130 M158 42 V70" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="square" />
        <path d="M42 158 H70 M42 158 V130" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="square" />
        <path d="M158 158 H130 M158 158 V130" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="4" strokeLinecap="square" />
        <path d="M66 142 V58 L134 142 V58" fill="none" stroke="#08080c" strokeWidth="28" strokeLinejoin="miter" strokeLinecap="square" />
        <path d="M66 142 V58 L134 142 V58" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="16" strokeLinejoin="miter" strokeLinecap="square" />
        <circle cx="134" cy="58" r="5" fill={`url(#${uid}-pink)`} stroke="#08080c" strokeWidth="2" />
        <path d="M84 168 H116" stroke={`url(#${uid}-acid)`} strokeWidth="2" />
        <circle cx="158" cy="100" r="3" fill={`url(#${uid}-acid)`} />
        <path d="M22 100 H36" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />
        <path d="M164 100 H178" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />
      </g>
    </svg>
  );
}
