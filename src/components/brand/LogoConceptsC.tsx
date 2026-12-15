import { MascotNova } from "@/components/brand/MascotNova";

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

export function MascotStickerMark({ className, compact }: MarkProps) {
  return (
    <div className={`relative flex items-center justify-center ${className ?? ""}`}>
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2rem] border-[5px] border-white bg-[linear-gradient(145deg,#ffffff_0%,#e2e8f0_55%,#94a3b8_100%)] shadow-[0_18px_40px_rgba(10,10,10,0.25)]">
        <MascotNova
          pose={compact ? "promo" : "wave"}
          bare
          reduced
          viewBox={compact ? "120 40 220 220" : "0 0 460 600"}
          className={compact ? "h-[118%] w-auto" : "h-[96%] w-auto"}
          label="NØVA"
        />
        {!compact && (
          <span className="absolute bottom-2 left-0 right-0 text-center font-mono text-[0.5rem] uppercase tracking-[0.28em] text-bone/55">
            NØVA / sticker
          </span>
        )}
      </div>
    </div>
  );
}

export function Emblem3DMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Emblema 3D NØVIX">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-dark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#64748b" />
          <stop offset="0.5" stopColor="#1e293b" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
        <radialGradient id={`${uid}-field`} cx="42%" cy="28%" r="80%">
          <stop offset="0" stopColor="#2a1b4a" />
          <stop offset="0.55" stopColor="#140f24" />
          <stop offset="1" stopColor="#07060c" />
        </radialGradient>
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <filter id={`${uid}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#0a0a0a" floodOpacity="0.28" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-shadow)`}>
        <path
          d="M100 18 L132 34 L152 16 L170 48 V108 Q170 158 100 198 Q30 158 30 108 V48 L48 16 L68 34 Z"
          fill="#0a0a0a"
          opacity="0.22"
          transform="translate(0 8)"
        />
        <path
          d="M100 18 L132 34 L152 16 L170 48 V108 Q170 158 100 198 Q30 158 30 108 V48 L48 16 L68 34 Z"
          fill={`url(#${uid}-dark)`}
          transform="translate(4 6)"
        />
        <path
          d="M100 18 L132 34 L152 16 L170 48 V108 Q170 158 100 198 Q30 158 30 108 V48 L48 16 L68 34 Z"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M100 36 L124 48 L142 32 L154 54 V106 Q154 146 100 180 Q46 146 46 106 V54 L58 32 L76 48 Z"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="2"
        />
        <path
          d="M100 46 L118 56 L132 42 L142 60 V104 Q142 136 100 164 Q58 136 58 104 V60 L68 42 L82 56 Z"
          fill={`url(#${uid}-field)`}
          stroke="#0a0a0a"
          strokeWidth="1.5"
        />
        <text
          x="100"
          y="120"
          textAnchor="middle"
          fontFamily="Anton, sans-serif"
          fontSize="58"
          letterSpacing="-3"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeWidth="2"
        >
          NØ
        </text>
        <circle cx="100" cy="150" r="4" fill={`url(#${uid}-pink)`} />
        <path d="M62 60 L54 40 L74 50 Z" fill={`url(#${uid}-pink)`} />
        <path d="M138 60 L146 40 L126 50 Z" fill={`url(#${uid}-pink)`} />
        <path d="M60 82 Q54 104 60 126" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
        <path d="M140 82 Q146 104 140 126" fill="none" stroke="#0a0a0a" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FashionWordmark({ className, uid, compact }: MarkProps) {
  if (compact) {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Monograma NØ">
        <defs>
          <ChromeGradient id={`${uid}-chrome`} />
          <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f9a8d4" />
            <stop offset="1" stopColor="#db2777" />
          </linearGradient>
        </defs>
        <text
          x="100"
          y="142"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="118"
          letterSpacing="-8"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeWidth="2"
        >
          NØ
        </text>
        <path d="M52 162 H148" stroke="#0a0a0a" strokeWidth="2" />
        <circle cx="148" cy="162" r="4" fill={`url(#${uid}-pink)`} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 180" className={className} role="img" aria-label="Wordmark NØVIX">
      <defs>
        <ChromeGradient id={`${uid}-chrome`} />
        <linearGradient id={`${uid}-pink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>
      <text
        x="210"
        y="110"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="104"
        letterSpacing="-2"
        fill="#0a0a0a"
      >
        N<tspan fill={`url(#${uid}-chrome)`} stroke="#0a0a0a" strokeWidth="2">Ø</tspan>VIX
      </text>
      <path d="M60 132 H360" stroke="#0a0a0a" strokeWidth="2" />
      <text
        x="210"
        y="154"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="9"
        letterSpacing="6"
        fill="#0a0a0a"
        opacity="0.5"
      >
        DIGITAL STORE · COLOMBIA
      </text>
      <circle cx="360" cy="132" r="4" fill={`url(#${uid}-pink)`} />
    </svg>
  );
}

export function AnimeGamingMark({ className, uid }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Emblema cyber NØVIX">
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
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#7c3aed" floodOpacity="0.55" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-glow)`}>
        <path
          d="M30 58 L66 14 L94 38 L108 6 L126 38 L170 58 L148 132 L100 188 L52 132 Z"
          fill="#0a0a0a"
          stroke="#7c3aed"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M52 64 L78 30 L96 50 L108 24 L122 50 L148 64 L132 120 L100 160 L68 120 Z"
          fill={`url(#${uid}-chrome)`}
          stroke="#0a0a0a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M64 74 L136 68 L130 96 L70 102 Z" fill={`url(#${uid}-cyan)`} stroke="#0a0a0a" strokeWidth="2" />
        <path d="M72 78 L128 73" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
        <path d="M100 42 L86 76 L102 76 L90 110 L120 68 L104 68 Z" fill={`url(#${uid}-pink)`} stroke="#0a0a0a" strokeWidth="1.5" />
        <path d="M76 118 L100 140 L124 118 L112 118 L100 128 L88 118 Z" fill="#0a0a0a" />
        <path d="M86 122 L100 132 L114 122" fill="none" stroke="#e2e8f0" strokeWidth="2" />
        <path d="M40 90 L20 82" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 104 L18 104" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
        <path d="M160 90 L180 82" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
        <path d="M160 104 L182 104" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
