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

export function CutMark({ className, uid = "cut" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Corte">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <g transform="rotate(-8 100 100)">
          <rect x="10" y="56" width="180" height="88" fill="#08080c" stroke="#ffffff" strokeOpacity="0.10" strokeWidth="1.5" />
          <text x="100" y="116" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="42" letterSpacing="-2" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" paintOrder="stroke">
            NØVIX
          </text>
          <path d="M14 136 L186 64" stroke="#08080c" strokeWidth="13" />
          <path d="M14 136 L186 64" stroke={`url(#${uid}-acid)`} strokeWidth="2.5" />
          <path d="M18 142 L182 70" stroke={`url(#${uid}-pink)`} strokeWidth="1.5" />
          <path d="M100 44 V56" stroke={`url(#${uid}-acid)`} strokeWidth="2" />
          <circle cx="182" cy="64" r="3" fill={`url(#${uid}-pink)`} />
        </g>
        <text x="100" y="172" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="7" letterSpacing="3" fill="#ffffff" fillOpacity="0.35">
          DIGITAL STORE
        </text>
      </g>
    </svg>
  );
}

export function SealMark({ className, uid = "seal" }: MarkProps) {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const x1 = 100 + Math.cos(angle) * 80;
    const y1 = 100 + Math.sin(angle) * 80;
    const x2 = 100 + Math.cos(angle) * 86;
    const y2 = 100 + Math.sin(angle) * 86;
    return <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={i % 3 === 0 ? `url(#${uid}-acid)` : "#ffffff"} strokeOpacity={i % 3 === 0 ? 1 : 0.3} strokeWidth="2" />;
  });

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Sello">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <circle cx="100" cy="100" r="90" fill="#08080c" stroke={`url(#${uid}-chrome)`} strokeWidth="2" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        {ticks}
        <circle cx="100" cy="100" r="64" fill="none" stroke={`url(#${uid}-acid)`} strokeWidth="1.5" strokeDasharray="2 5" />
        <text x="100" y="118" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="58" letterSpacing="-3" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" paintOrder="stroke">
          12
        </text>
        <text x="100" y="140" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="7" letterSpacing="4" fill={`url(#${uid}-acid)`}>
          CROMO
        </text>
        <path d="M30 170 L170 30" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeLinecap="round" />
        <circle cx="170" cy="30" r="3" fill={`url(#${uid}-pink)`} />
      </g>
    </svg>
  );
}

export function EchoMark({ className, uid = "echo" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Eco">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <text x="100" y="108" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="46" letterSpacing="-3" fill={`url(#${uid}-cyan)`} fillOpacity="0.35" transform="translate(-10 -10)">
          NØVIX
        </text>
        <text x="100" y="108" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="46" letterSpacing="-3" fill={`url(#${uid}-pink)`} fillOpacity="0.35" transform="translate(10 10)">
          NØVIX
        </text>
        <text x="100" y="108" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="46" letterSpacing="-3" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="3" paintOrder="stroke">
          NØVIX
        </text>
        <path d="M28 124 H172" stroke={`url(#${uid}-acid)`} strokeWidth="3" />
        <path d="M28 132 H172" stroke={`url(#${uid}-pink)`} strokeWidth="1.5" />
        <text x="100" y="154" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="7" letterSpacing="3" fill="#ffffff" fillOpacity="0.4">
          SIGNAL / 12
        </text>
        <circle cx="172" cy="56" r="3" fill={`url(#${uid}-acid)`} />
      </g>
    </svg>
  );
}

export function StackMark({ className, uid = "stack" }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="NØVIX Bloque">
      <Defs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <rect x="12" y="12" width="176" height="176" fill="#08080c" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.5" />
        <path d="M12 44 H188" stroke={`url(#${uid}-acid)`} strokeWidth="2" />
        <path d="M12 156 H188" stroke={`url(#${uid}-acid)`} strokeWidth="2" />
        <text x="100" y="105" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="78" letterSpacing="-5" fill={`url(#${uid}-chrome)`} stroke="#08080c" strokeWidth="4" paintOrder="stroke">
          NØ
        </text>
        <text x="100" y="152" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="48" letterSpacing="1" fill={`url(#${uid}-acid)`} stroke="#08080c" strokeWidth="3" paintOrder="stroke">
          VIX
        </text>
        <circle cx="170" cy="30" r="3" fill={`url(#${uid}-pink)`} />
        <path d="M28 174 L172 26" stroke={`url(#${uid}-pink)`} strokeWidth="2" strokeLinecap="round" />
        <text x="100" y="178" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="6" letterSpacing="3" fill="#ffffff" fillOpacity="0.35">
          DIGITAL STORE
        </text>
      </g>
    </svg>
  );
}
