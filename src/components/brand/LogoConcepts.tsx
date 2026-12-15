type MarkProps = {
  className?: string;
  uid: string;
};

const CHROME_STOPS = [
  ["0", "#ffffff"],
  ["0.16", "#f8fafc"],
  ["0.34", "#cbd5e1"],
  ["0.5", "#64748b"],
  ["0.64", "#e2e8f0"],
  ["0.82", "#94a3b8"],
  ["1", "#f8fafc"],
] as const;

function ChromeGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      {CHROME_STOPS.map(([offset, color]) => (
        <stop key={offset} offset={offset} stopColor={color} />
      ))}
    </linearGradient>
  );
}

export function OrbitaMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Propuesta Ørbita">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
        <mask id={`${uid}-slash`}>
          <rect width="200" height="200" fill="#fff" />
          <rect x="10" y="88" width="180" height="24" fill="#000" transform="rotate(-45 100 100)" />
        </mask>
        <clipPath id={`${uid}-clip`}>
          <circle cx="100" cy="100" r="82" />
        </clipPath>
      </defs>

      <path
        d="M18 118 A84 84 0 0 0 182 118"
        fill="none"
        stroke={`url(#${uid}-cyan)`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="100" cy="100" r="82" fill={`url(#${uid}-chrome)`} mask={`url(#${uid}-slash)`} />
      <circle
        cx="100"
        cy="100"
        r="82"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        mask={`url(#${uid}-slash)`}
      />
      <ellipse cx="74" cy="68" rx="28" ry="16" fill="#ffffff" opacity="0.55" transform="rotate(-32 74 68)" />
      <g clipPath={`url(#${uid}-clip)`}>
        <rect x="10" y="86" width="180" height="2" fill="#ffffff" opacity="0.85" transform="rotate(-45 100 100)" />
        <rect x="10" y="112" width="180" height="2" fill="#0a0a0a" opacity="0.2" transform="rotate(-45 100 100)" />
      </g>
      <circle cx="100" cy="100" r="8" fill={`url(#${uid}-pink)`} stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="2.5" fill="#ffffff" opacity="0.8" />
      <circle cx="170" cy="112" r="5" fill={`url(#${uid}-pink)`} stroke="#ffffff" strokeWidth="1.5" />
    </svg>
  );
}

export function CaratulaMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="24 20 152 140" className={className} role="img" aria-label="Propuesta Carátula NX">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
      </defs>

      <path
        d="M30 64 Q30 52 42 52 H128 L144 28 L160 52 V136 Q160 148 148 148 H42 Q30 148 30 136 Z"
        fill={`url(#${uid}-chrome)`}
        stroke="#0a0a0a"
        strokeOpacity="0.18"
        strokeWidth="2"
      />
      <path d="M128 52 L144 28 L160 52" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.5" />
      <path d="M134 52 L144 36 L154 52 Z" fill={`url(#${uid}-pink)`} />
      <rect x="42" y="62" width="4" height="76" fill={`url(#${uid}-cyan)`} />
      <rect x="60" y="66" width="54" height="68" rx="5" fill="#140f24" />
      <rect x="64" y="70" width="46" height="60" rx="3" fill="none" stroke="#ffffff" strokeOpacity="0.16" />
      <path d="M80 86 L98 100 L80 114 Z" fill={`url(#${uid}-cyan)`} />
      <rect x="122" y="66" width="28" height="68" rx="3" fill="none" stroke="#ffffff" strokeOpacity="0.2" />
      <g fill="#ffffff" opacity="0.45">
        <rect x="126" y="76" width="20" height="2" />
        <rect x="126" y="82" width="14" height="2" />
        <rect x="126" y="88" width="22" height="2" />
      </g>
      <g fill="#ffffff" opacity="0.35">
        <rect x="42" y="136" width="20" height="2" />
        <rect x="66" y="136" width="40" height="2" />
      </g>
      <circle cx="150" cy="62" r="3" fill={`url(#${uid}-pink)`} />
    </svg>
  );
}

export function CalaveraMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Propuesta Calavera de Señal">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
      </defs>

      <path
        d="M62 62 L48 22 L82 40 Q100 32 118 40 L152 22 L138 62 Q154 78 154 104 Q154 138 126 156 L100 176 L74 156 Q46 138 46 104 Q46 78 62 62 Z"
        fill={`url(#${uid}-chrome)`}
        stroke="#0a0a0a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M58 54 L50 30 L74 44 Z" fill={`url(#${uid}-pink)`} />
      <path d="M142 54 L150 30 L126 44 Z" fill={`url(#${uid}-pink)`} />
      <ellipse cx="100" cy="64" rx="26" ry="12" fill="#ffffff" opacity="0.45" />
      <circle cx="78" cy="98" r="15" fill="#0a0a0a" />
      <line x1="68" y1="108" x2="88" y2="88" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="122" cy="98" r="15" fill="#0a0a0a" />
      <circle cx="122" cy="98" r="4" fill={`url(#${uid}-pink)`} />
      <path d="M100 116 L108 126 L92 126 Z" fill="#0a0a0a" />
      <rect x="78" y="134" width="44" height="16" rx="4" fill="#0a0a0a" />
      <g stroke="#e2e8f0" strokeWidth="2">
        <line x1="84" y1="137" x2="84" y2="147" />
        <line x1="92" y1="137" x2="92" y2="147" />
        <line x1="100" y1="137" x2="100" y2="147" />
        <line x1="108" y1="137" x2="108" y2="147" />
        <line x1="116" y1="137" x2="116" y2="147" />
      </g>
      <path d="M56 34 L42 12" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" />
      <path d="M144 34 L158 12" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="12" r="4" fill={`url(#${uid}-cyan)`} />
      <circle cx="158" cy="12" r="4" fill={`url(#${uid}-cyan)`} />
      <path d="M34 22 A12 12 0 0 1 48 8" fill="none" stroke={`url(#${uid}-cyan)`} strokeWidth="2" opacity="0.7" />
      <path d="M166 22 A12 12 0 0 0 152 8" fill="none" stroke={`url(#${uid}-cyan)`} strokeWidth="2" opacity="0.7" />
    </svg>
  );
}

export function EspectroMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Propuesta Espectro NØVIX">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
      </defs>

      <rect x="36" y="34" width="24" height="132" rx="7" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeOpacity="0.12" strokeWidth="1.5" />
      <rect x="140" y="34" width="24" height="132" rx="7" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeOpacity="0.12" strokeWidth="1.5" />
      <path d="M60 34 L84 34 L164 166 L140 166 Z" fill={`url(#${uid}-chrome)`} />
      <path d="M72 34 L80 34 L148 166 L140 166 Z" fill={`url(#${uid}-pink)`} />
      <path d="M60 34 L84 34 L164 166 L140 166 Z" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" />
      <line x1="28" y1="76" x2="172" y2="76" stroke={`url(#${uid}-cyan)`} strokeWidth="2" opacity="0.65" />
      <line x1="28" y1="124" x2="172" y2="124" stroke={`url(#${uid}-cyan)`} strokeWidth="2" opacity="0.45" />
      <circle cx="28" cy="76" r="4" fill={`url(#${uid}-cyan)`} />
      <circle cx="172" cy="124" r="4" fill={`url(#${uid}-pink)`} />
      <circle cx="100" cy="100" r="5" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}
