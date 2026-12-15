type MarkProps = {
  className?: string;
  uid: string;
  compact?: boolean;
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

function ChromeGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      {CHROME_STOPS.map(([offset, color]) => (
        <stop key={offset} offset={offset} stopColor={color} />
      ))}
    </linearGradient>
  );
}

function CyberDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <ChromeGradient id={`${uid}-chrome`} />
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
  );
}

export function CyberVisorMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Cyber fox visor">
      <CyberDefs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M28 58 L64 12 L92 36 L108 4 L126 36 L172 58 L150 128 L100 188 L50 128 Z" fill="#0a0a0a" stroke="#7c3aed" strokeWidth="3" strokeLinejoin="round" />
        <path d="M52 64 L78 30 L96 50 L108 24 L122 50 L148 64 L132 118 L100 158 L68 118 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M62 74 L138 68 L132 96 L68 102 Z" fill={`url(#${uid}-cyan)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M72 78 L128 73" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
        <path d="M100 42 L86 76 L102 76 L90 110 L120 68 L104 68 Z" fill={`url(#${uid}-pink)`} stroke="#0a0a0a" strokeWidth="1.5" />
        <path d="M82 118 L118 118 L108 148 L92 148 Z" fill="#0a0a0a" />
        <path d="M88 124 L100 134 L112 124" fill="none" stroke="#e2e8f0" strokeWidth="2" />
        <path d="M92 118 L96 128 L100 118 Z" fill="#ffffff" />
        <path d="M108 118 L104 128 L100 118 Z" fill="#ffffff" />
        <circle cx="100" cy="114" r="3" fill={`url(#${uid}-pink)`} />
        <path d="M40 90 L20 82" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 104 L18 104" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
        <path d="M160 90 L180 82" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
        <path d="M160 104 L182 104" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function OniMaskMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Oni cyber mask">
      <CyberDefs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M58 30 Q42 6 56 0 Q70 12 74 28 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M142 30 Q158 6 144 0 Q130 12 126 28 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M34 76 L60 30 L86 50 L100 18 L114 50 L140 30 L166 76 L150 136 L100 188 L50 136 Z" fill="#0a0a0a" stroke="#f472b6" strokeWidth="3" strokeLinejoin="round" />
        <path d="M58 80 L76 48 L94 62 L100 42 L106 62 L124 48 L142 80 L128 128 L100 164 L72 128 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="100" cy="78" r="10" fill="#0a0a0a" stroke={`url(#${uid}-chrome)`} strokeWidth="2" />
        <line x1="93" y1="85" x2="107" y2="71" stroke={`url(#${uid}-chrome)`} strokeWidth="2" />
        <circle cx="100" cy="78" r="2" fill={`url(#${uid}-pink)`} />
        <path d="M64 90 L92 86 L88 102 L66 104 Z" fill={`url(#${uid}-cyan)`} stroke="#0a0a0a" strokeWidth="1.5" />
        <path d="M136 90 L108 86 L112 102 L134 104 Z" fill={`url(#${uid}-cyan)`} stroke="#0a0a0a" strokeWidth="1.5" />
        <path d="M72 120 Q100 140 128 120 L122 134 Q100 150 78 134 Z" fill="#0a0a0a" />
        <path d="M78 122 L84 130 L90 122 Z" fill="#e2e8f0" />
        <path d="M92 122 L98 131 L104 122 Z" fill="#e2e8f0" />
        <path d="M106 122 L112 131 L118 122 Z" fill="#e2e8f0" />
        <path d="M58 108 L48 96 L66 98 Z" fill={`url(#${uid}-pink)`} />
        <path d="M142 108 L152 96 L134 98 Z" fill={`url(#${uid}-pink)`} />
      </g>
    </svg>
  );
}

export function MechaFoxMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Mecha fox">
      <CyberDefs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M70 46 L58 18" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
        <path d="M130 46 L142 18" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
        <circle cx="58" cy="18" r="4" fill={`url(#${uid}-cyan)`} />
        <circle cx="142" cy="18" r="4" fill={`url(#${uid}-pink)`} />
        <path d="M40 72 L70 30 L100 44 L130 30 L160 72 L146 128 L100 172 L54 128 Z" fill="#0a0a0a" stroke="#06b6d4" strokeWidth="3" strokeLinejoin="round" />
        <path d="M58 78 L78 46 L100 58 L122 46 L142 78 L130 120 L100 152 L70 120 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M64 86 L136 82 L132 104 L68 108 Z" fill={`url(#${uid}-cyan)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M72 90 L128 86" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
        <path d="M82 118 L118 118 L110 144 L90 144 Z" fill="#0a0a0a" />
        <path d="M90 124 L100 132 L110 124" fill="none" stroke="#e2e8f0" strokeWidth="2" />
        <circle cx="100" cy="114" r="3" fill={`url(#${uid}-pink)`} />
        <path d="M52 96 L62 96 L62 106" fill="none" stroke="#06b6d4" strokeWidth="1.5" opacity="0.7" />
        <path d="M148 96 L138 96 L138 106" fill="none" stroke="#06b6d4" strokeWidth="1.5" opacity="0.7" />
        <path d="M60 70 L74 62" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
        <path d="M140 70 L126 62" stroke="#0a0a0a" strokeOpacity="0.2" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function ShinobiFoxMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Shinobi fox">
      <CyberDefs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M32 64 L66 18 L94 40 L108 10 L126 40 L168 64 L148 130 L100 184 L52 130 Z" fill="#0a0a0a" stroke="#7c3aed" strokeWidth="3" strokeLinejoin="round" />
        <path d="M52 68 L76 34 L96 52 L108 28 L122 52 L148 68 L132 118 L100 156 L68 118 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M56 70 L144 64 L140 84 L60 90 Z" fill="#0a0a0a" />
        <rect x="76" y="68" width="48" height="14" rx="2" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="1.5" />
        <circle cx="100" cy="75" r="5" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
        <line x1="96" y1="79" x2="104" y2="71" stroke="#0a0a0a" strokeWidth="1.5" />
        <path d="M64 94 L136 88 L130 112 L70 118 Z" fill="#0a0a0a" />
        <path d="M70 100 L92 98" stroke="#06b6d4" strokeWidth="2" />
        <path d="M108 98 L130 96" stroke="#06b6d4" strokeWidth="2" />
        <path d="M36 124 L164 44" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 130 L160 50" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M164 44 L176 40 L170 52 Z" fill="#f472b6" />
      </g>
    </svg>
  );
}

export function BladeNMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Blade N">
      <CyberDefs uid={uid} />
      <g filter={`url(#${uid}-glow)`}>
        <path d="M100 10 L178 55 V145 L100 190 L22 145 V55 Z" fill="#0a0a0a" stroke="#7c3aed" strokeWidth="2" />
        <path d="M38 164 L62 164 L74 36 L50 36 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M138 36 L162 36 L150 164 L126 164 Z" fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M62 36 L86 36 L162 164 L138 164 Z" fill="#0a0a0a" stroke="#7c3aed" strokeWidth="2" />
        <path d="M70 36 L82 36 L156 164 L144 164 Z" fill={`url(#${uid}-pink)`} />
        <path d="M30 70 L170 130" stroke="#06b6d4" strokeWidth="2" opacity="0.7" />
        <path d="M30 130 L170 70" stroke="#06b6d4" strokeWidth="2" opacity="0.4" />
        <circle cx="100" cy="100" r="5" fill="#ffffff" />
        <circle cx="166" cy="48" r="4" fill={`url(#${uid}-pink)`} />
        <circle cx="34" cy="152" r="4" fill={`url(#${uid}-cyan)`} />
      </g>
    </svg>
  );
}

export function StreetWordmarkMark({ className, uid, compact }: MarkProps) {
  if (compact) {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Street monogram NØ">
        <CyberDefs uid={uid} />
        <g transform="skewX(-8)">
          <text
            x="100"
            y="130"
            textAnchor="middle"
            fontFamily="Anton, sans-serif"
            fontSize="102"
            letterSpacing="-4"
            fill={`url(#${uid}-chrome)`}
            stroke="#0a0a0a"
            strokeWidth="4"
          >
            NØ
          </text>
        </g>
        <path d="M132 32 L114 78 L128 78 L108 132 L148 64 L132 64 Z" fill={`url(#${uid}-pink)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M40 154 H160" stroke={`url(#${uid}-cyan)`} strokeWidth="3" strokeLinecap="round" />
        <circle cx="160" cy="154" r="4" fill={`url(#${uid}-pink)`} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 180" className={className} role="img" aria-label="Street wordmark NØVIX">
      <CyberDefs uid={uid} />
      <g transform="skewX(-8)">
        <text
          x="210"
          y="112"
          textAnchor="middle"
          fontFamily="Anton, sans-serif"
          fontSize="96"
          letterSpacing="-4"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeWidth="5"
        >
          NØVIX
        </text>
      </g>
      <path d="M282 28 L252 80 L272 80 L242 142 L302 70 L280 70 Z" fill={`url(#${uid}-pink)`} stroke="#0a0a0a" strokeWidth="2" />
      <path d="M50 142 H370" stroke={`url(#${uid}-cyan)`} strokeWidth="3" strokeLinecap="round" />
      <circle cx="370" cy="142" r="4" fill={`url(#${uid}-pink)`} />
      <path d="M38 42 L58 22" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M32 58 L48 42" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
