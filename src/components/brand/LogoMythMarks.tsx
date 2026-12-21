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
        <stop offset="0.5" stopColor="#22d3ee" />
        <stop offset="1" stopColor="#0e7490" />
      </linearGradient>
      <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#a3e635" floodOpacity="0.28" />
      </filter>
    </defs>
  );
}

export function CrownMark({ className, uid = "crown" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Crown">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M38 136 L26 58 L70 88 L100 30 L130 88 L174 58 L162 136 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" strokeLinejoin="round" />
        <path d="M44 126 L36 74 L72 100 L100 52 L128 100 L164 74 L156 126 Z" fill="#08080c" stroke={`url(#${uid}-acid)`} strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 138 H160 V162 H40 Z" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" />
        <circle cx="60" cy="150" r="5" fill={`url(#${uid}-acid)`} />
        <circle cx="80" cy="150" r="4" fill={`url(#${uid}-cyan)`} />
        <path d="M100 140 L108 150 L100 160 L92 150 Z" fill={`url(#${uid}-pink)`} />
        <circle cx="120" cy="150" r="4" fill={`url(#${uid}-cyan)`} />
        <circle cx="140" cy="150" r="5" fill={`url(#${uid}-acid)`} />
        <path d="M30 174 L170 26" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M100 18 V30" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="166" cy="44" r="3" fill={`url(#${uid}-pink)`} />
      </g>
    </svg>
  );
}

export function PortalMark({ className, uid = "portal" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Portal">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M30 178 V94 C30 55 60 26 100 26 C140 26 170 55 170 94 V178 H136 V94 C136 74 120 58 100 58 C80 58 64 74 64 94 V178 Z" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="4" strokeLinejoin="round" />
        <path d="M46 178 V94 C46 63 70 40 100 40 C130 40 154 63 154 94 V178" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="2.5" />
        <path d="M78 178 V94 C78 82 87 72 100 72 C113 72 122 82 122 94 V178" fill="none" stroke={`url(#${uid}-cyan)`} strokeWidth="2" />
        <path d="M100 72 V178" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeDasharray="5 7" />
        <circle cx="100" cy="58" r="4" fill={`url(#${uid}-pink)`} />
        <path d="M24 174 L176 26" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M34 166 L166 34" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" strokeLinecap="round" />
        <path d="M18 100 H30" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
        <path d="M170 100 H182" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function SpiralMark({ className, uid = "spiral" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Spiral">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M100 100 C100 82 116 70 134 78 C156 88 162 118 146 138 C126 164 88 166 62 144 C32 118 34 70 68 44 C108 14 164 36 178 82" fill="none" stroke="#08080c" strokeWidth="24" strokeLinecap="round" />
        <path d="M100 100 C100 82 116 70 134 78 C156 88 162 118 146 138 C126 164 88 166 62 144 C32 118 34 70 68 44 C108 14 164 36 178 82" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="13" strokeLinecap="round" />
        <path d="M100 100 C100 82 116 70 134 78" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="10" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="3" />
        <circle cx="100" cy="100" r="3" fill={`url(#${uid}-pink)`} />
        <path d="M30 176 L170 24" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="174" cy="72" r="4" fill={`url(#${uid}-acid)`} />
      </g>
    </svg>
  );
}

export function AnchorMark({ className, uid = "anchor" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Anchor">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <circle cx="100" cy="40" r="15" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="9" />
        <path d="M58 70 H142" stroke="#08080c" strokeWidth="17" strokeLinecap="square" />
        <path d="M58 70 H142" stroke={`url(#${uid}-chrome)`} strokeWidth="11" strokeLinecap="square" />
        <circle cx="58" cy="70" r="7" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="2" />
        <circle cx="142" cy="70" r="7" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="2" />
        <path d="M100 56 V158" stroke={`url(#${uid}-chrome)`} strokeWidth="13" strokeLinecap="square" />
        <path d="M56 108 C56 146 76 166 100 166 C124 166 144 146 144 108" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="13" strokeLinecap="round" />
        <path d="M56 108 L42 124 L72 124 Z" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M144 108 L158 124 L128 124 Z" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M86 90 H114 V118 H86 Z" fill="#08080c" stroke={`url(#${uid}-cyan)`} strokeWidth="2" />
        <path d="M90 94 V114 L110 94 V114" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="4" strokeLinejoin="miter" />
        <path d="M28 178 L172 22" stroke={`url(#${uid}-pink)`} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="166" cy="44" r="3" fill={`url(#${uid}-pink)`} />
      </g>
    </svg>
  );
}
