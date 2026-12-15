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

export function PortalMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Propuesta NØVA Portal">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
      </defs>

      <path
        d="M54 174 V96 Q54 70 72 58 L58 28 L88 44 Q100 38 112 44 L142 28 L128 58 Q146 70 146 96 V174 Z"
        fill={`url(#${uid}-chrome)`}
        stroke="#0a0a0a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M62 40 L72 34 L70 52 Z" fill={`url(#${uid}-pink)`} />
      <path d="M138 40 L128 34 L130 52 Z" fill={`url(#${uid}-pink)`} />
      <path d="M70 162 V104 Q70 82 100 68 Q130 82 130 104 V162 Z" fill="#140f24" />
      <path d="M86 104 L114 124 L86 144 Z" fill={`url(#${uid}-cyan)`} />
      <circle cx="100" cy="56" r="4" fill={`url(#${uid}-pink)`} />
      <path d="M58 42 A14 14 0 0 1 72 28" fill="none" stroke={`url(#${uid}-cyan)`} strokeWidth="2" opacity="0.7" />
      <path d="M142 42 A14 14 0 0 0 128 28" fill="none" stroke={`url(#${uid}-cyan)`} strokeWidth="2" opacity="0.7" />
      <path d="M54 96 V174" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

export function TokenMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Propuesta NØVIX Token">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>

      <circle cx="100" cy="100" r="84" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="3" />
      <circle
        cx="100"
        cy="100"
        r="84"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="7"
        strokeDasharray="2 8"
      />
      <circle cx="100" cy="100" r="64" fill="#140f24" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
      <text
        x="100"
        y="118"
        textAnchor="middle"
        fontFamily="Anton, sans-serif"
        fontSize="60"
        letterSpacing="-3"
        fill={`url(#${uid}-chrome)`}
        stroke="#0a0a0a"
        strokeWidth="2"
      >
        NØ
      </text>
      <circle cx="100" cy="158" r="4" fill={`url(#${uid}-pink)`} />
    </svg>
  );
}

export function TicketMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 240 140" className={className} role="img" aria-label="Propuesta NØVIX Ticket">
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
        <mask id={`${uid}-notch`}>
          <rect width="240" height="140" fill="#fff" />
          <circle cx="28" cy="70" r="13" fill="#000" />
          <circle cx="212" cy="70" r="13" fill="#000" />
        </mask>
      </defs>

      <g mask={`url(#${uid}-notch)`}>
        <path
          d="M28 34 Q28 22 40 22 H200 Q212 22 212 34 V106 Q212 118 200 118 H40 Q28 118 28 106 Z"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeOpacity="0.2"
          strokeWidth="2"
        />
        <rect x="28" y="22" width="184" height="2" fill={`url(#${uid}-cyan)`} opacity="0.6" />
        <line x1="160" y1="24" x2="160" y2="116" stroke="#0a0a0a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 5" />
      </g>
      <text
        x="92"
        y="82"
        textAnchor="middle"
        fontFamily="Anton, sans-serif"
        fontSize="32"
        letterSpacing="-2"
        fill="#0a0a0a"
      >
        NØVIX
      </text>
      <g fill="#0a0a0a" opacity="0.45">
        <rect x="172" y="38" width="3" height="64" />
        <rect x="178" y="38" width="2" height="64" />
        <rect x="183" y="38" width="4" height="64" />
        <rect x="190" y="38" width="2" height="64" />
        <rect x="195" y="38" width="3" height="64" />
        <rect x="201" y="38" width="2" height="64" />
      </g>
      <circle cx="196" cy="34" r="4" fill={`url(#${uid}-pink)`} />
    </svg>
  );
}

export function FirmaMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Propuesta NØVIX Firma">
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

      <text
        x="100"
        y="140"
        textAnchor="middle"
        fontFamily="Anton, sans-serif"
        fontSize="118"
        letterSpacing="-8"
        fill={`url(#${uid}-chrome)`}
        stroke="#0a0a0a"
        strokeWidth="3"
      >
        NØ
      </text>
      <path d="M36 158 H164" stroke={`url(#${uid}-cyan)`} strokeWidth="3" strokeLinecap="round" />
      <circle cx="164" cy="158" r="4" fill={`url(#${uid}-pink)`} />
    </svg>
  );
}
