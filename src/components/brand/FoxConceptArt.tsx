"use client";

type ArtProps = {
  className?: string;
  label?: string;
};

function frameProps(label?: string) {
  return {
    role: label ? ("img" as const) : ("presentation" as const),
    "aria-label": label,
    "aria-hidden": label ? undefined : true,
  };
}

export function FoxBarrio({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 480 560" className={className} {...frameProps(label)}>
      <defs>
        <filter id="fb-rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="fb-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.1" />
          </feComponentTransfer>
        </filter>
      </defs>

      <rect width="480" height="560" fill="#F3EAD8" />
      <rect width="480" height="560" filter="url(#fb-paper)" opacity="0.55" />
      <circle cx="362" cy="150" r="122" fill="#FF2E8B" opacity="0.12" />
      <path d="M0 510C110 486 180 520 280 500S420 510 480 488" fill="none" stroke="#171310" strokeWidth="3" opacity="0.18" />
      <text x="24" y="38" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#171310" letterSpacing="3">
        NØVA / 01
      </text>
      <text x="456" y="38" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#171310" letterSpacing="2">
        ZORRO DE BARRIO
      </text>

      <g filter="url(#fb-rough)">
        <path d="M120 380L360 380L410 560L70 560Z" fill="#171310" />
        <path d="M150 392L330 560" stroke="#FF2E8B" strokeWidth="24" strokeLinecap="round" />
        <path d="M150 392L330 560" stroke="#171310" strokeWidth="5" strokeLinecap="round" opacity="0.35" fill="none" />
        <circle cx="244" cy="480" r="18" fill="#F3EAD8" stroke="#171310" strokeWidth="5" />
        <path d="M244 466V494" stroke="#171310" strokeWidth="5" />
        <path d="M200 330L300 330L320 395L180 395Z" fill="#B34E1C" stroke="#171310" strokeWidth="6" />

        <path d="M140 270L105 315L155 305L120 350L180 320L190 345L215 315" fill="#D96B2B" stroke="#171310" strokeWidth="6" strokeLinejoin="round" />
        <path d="M130 230C130 170 175 135 235 135C285 135 320 165 330 205L420 235L425 270L335 305C315 335 285 350 240 350C180 350 135 310 135 255Z" fill="#D96B2B" stroke="#171310" strokeWidth="7" strokeLinejoin="round" />
        <path d="M330 235L420 235L425 270L335 300Z" fill="#F3EAD8" stroke="#171310" strokeWidth="6" strokeLinejoin="round" />
        <path d="M415 240L442 249L418 261Z" fill="#171310" />

        <path d="M170 175L120 55L230 130Z" fill="#D96B2B" stroke="#171310" strokeWidth="7" strokeLinejoin="round" />
        <path d="M165 160L142 95L205 135Z" fill="#171310" opacity="0.85" />
        <path d="M120 55L150 85L130 98Z" fill="#171310" />
        <path d="M300 130L375 45L390 165Z" fill="#D96B2B" stroke="#171310" strokeWidth="7" strokeLinejoin="round" />
        <path d="M310 135L365 80L375 155Z" fill="#171310" opacity="0.85" />
        <path d="M375 45L360 85L386 92Z" fill="#171310" />

        <path d="M250 205C265 193 288 196 300 210C284 223 263 221 250 210Z" fill="#F3EAD8" stroke="#171310" strokeWidth="6" />
        <circle cx="279" cy="208" r="6" fill="#171310" />
        <path d="M248 196L305 202" stroke="#171310" strokeWidth="8" strokeLinecap="round" />
        <path d="M330 285C350 292 372 288 382 278" stroke="#171310" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M382 278L390 272" stroke="#171310" strokeWidth="5" strokeLinecap="round" />
        <path d="M360 270L410 258M365 278L415 280" stroke="#171310" strokeWidth="3" opacity="0.5" />

        <path d="M180 380L240 430L300 380" fill="none" stroke="#F3EAD8" strokeWidth="6" />
        <g transform="rotate(-6 320 470)">
          <rect x="290" y="450" width="60" height="34" fill="#C6E04A" stroke="#171310" strokeWidth="5" />
          <text x="320" y="473" textAnchor="middle" fontFamily="var(--font-editorial), Georgia, serif" fontWeight="900" fontSize="18" fill="#171310">
            NX
          </text>
        </g>
        <path d="M180 440L220 440M180 455L240 455" stroke="#F3EAD8" strokeWidth="3" opacity="0.3" />
      </g>
    </svg>
  );
}

export function FoxSignal({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 400 400" className={className} {...frameProps(label)}>
      <defs>
        <pattern id="fs-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#F3EAD8" strokeWidth="0.6" opacity="0.14" />
        </pattern>
      </defs>

      <rect width="400" height="400" fill="#1F3BE8" />
      <rect width="400" height="400" fill="url(#fs-grid)" />
      <circle cx="190" cy="190" r="152" fill="none" stroke="#35E0F0" strokeWidth="1.5" opacity="0.35" strokeDasharray="3 10" />
      <text x="20" y="30" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#F3EAD8" letterSpacing="3">
        NØVA / 02
      </text>
      <text x="380" y="30" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#F3EAD8" letterSpacing="2">
        ZORRO DE SEÑAL
      </text>

      <g stroke="#171310" strokeWidth="8" strokeLinejoin="round">
        <path d="M95 275C50 300 40 355 90 375C130 390 160 365 150 335C170 345 190 325 180 305Z" fill="#F3EAD8" />
        <path d="M100 285C65 305 60 345 95 360" fill="none" stroke="#35E0F0" strokeWidth="10" strokeLinecap="round" />

        <path d="M130 140L95 40L190 110Z" fill="#F3EAD8" />
        <path d="M245 110L315 35L325 145Z" fill="#F3EAD8" />
        <path d="M135 130L112 70L170 110Z" fill="#FF2E8B" stroke="none" />
        <path d="M255 115L305 62L312 135Z" fill="#FF2E8B" stroke="none" />

        <circle cx="190" cy="190" r="82" fill="#F3EAD8" />
        <path d="M255 180L370 205L260 240Z" fill="#F3EAD8" />
        <path d="M360 200L382 208L362 218Z" fill="#171310" />
        <path d="M120 220L90 250L140 245Z" fill="#F3EAD8" />

        <circle cx="235" cy="180" r="18" fill="none" stroke="#FF2E8B" strokeWidth="9" />
        <path d="M222 193L248 167" stroke="#FF2E8B" strokeWidth="9" strokeLinecap="round" />
        <path d="M120 190L150 200M115 210L145 218" stroke="#171310" strokeWidth="4" opacity="0.35" />
      </g>

      <text x="380" y="378" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="8" fill="#F3EAD8" letterSpacing="2">
        SEÑAL / 32 PX
      </text>
    </svg>
  );
}

export function FoxNocturno({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 480 560" className={className} {...frameProps(label)}>
      <defs>
        <linearGradient id="fn-bg" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#1B2B4A" />
          <stop offset="0.45" stopColor="#0B1020" />
          <stop offset="1" stopColor="#05060A" />
        </linearGradient>
        <linearGradient id="fn-fur" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#E08A4A" />
          <stop offset="0.45" stopColor="#B85C28" />
          <stop offset="1" stopColor="#6E2E12" />
        </linearGradient>
        <linearGradient id="fn-muzzle" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#FFF3E0" />
          <stop offset="0.6" stopColor="#E8D2B4" />
          <stop offset="1" stopColor="#B98E68" />
        </linearGradient>
        <linearGradient id="fn-coat" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#24324A" />
          <stop offset="0.5" stopColor="#101827" />
          <stop offset="1" stopColor="#070A10" />
        </linearGradient>
        <radialGradient id="fn-eye" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="0.4" stopColor="#FFB020" />
          <stop offset="1" stopColor="#8C5E19" />
        </radialGradient>
        <filter id="fn-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="fn-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.2" />
          </feComponentTransfer>
        </filter>
      </defs>

      <rect width="480" height="560" fill="url(#fn-bg)" />
      <circle cx="372" cy="112" r="72" fill="#F3EAD8" opacity="0.13" filter="url(#fn-soft)" />
      <path
        d="M0 432H40V372H70V432H100V332H140V432H190V362H220V432H260V312H305V432H340V352H380V432H425V322H465V432H480V560H0Z"
        fill="#05070C"
        opacity="0.92"
      />
      <ellipse cx="240" cy="470" rx="260" ry="62" fill="#35E0F0" opacity="0.08" filter="url(#fn-soft)" />
      <text x="24" y="36" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#F3EAD8" opacity="0.6" letterSpacing="3">
        NØVA / 03
      </text>
      <text x="456" y="36" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#F3EAD8" opacity="0.6" letterSpacing="2">
        ZORRO NOCTURNO
      </text>

      <g>
        <ellipse cx="300" cy="522" rx="185" ry="30" fill="#000000" opacity="0.55" filter="url(#fn-soft)" />

        <path d="M140 380L340 380L400 560L80 560Z" fill="url(#fn-coat)" stroke="#05070C" strokeWidth="5" />
        <path d="M200 380L240 452L280 380" fill="none" stroke="#35E0F0" strokeWidth="3" opacity="0.5" />
        <path d="M200 320L300 320L320 390L180 390Z" fill="#7A3414" stroke="#05070C" strokeWidth="4" />

        <path d="M145 270L110 315L160 305L125 350L185 320L195 345L220 315" fill="url(#fn-fur)" stroke="#05070C" strokeWidth="5" strokeLinejoin="round" />
        <path
          d="M140 230C140 160 190 120 250 120C310 120 345 160 350 210L430 240L435 275L345 310C325 340 290 355 245 355C185 355 140 315 140 260Z"
          fill="url(#fn-fur)"
          stroke="#05070C"
          strokeWidth="5"
        />
        <path d="M330 240L430 240L435 275L345 305Z" fill="url(#fn-muzzle)" stroke="#05070C" strokeWidth="4" />
        <path d="M415 245L442 254L418 266Z" fill="#05070C" />

        <path d="M175 175L120 55L235 130Z" fill="url(#fn-fur)" stroke="#05070C" strokeWidth="5" />
        <path d="M170 160L145 95L210 135Z" fill="#05070C" opacity="0.9" />
        <path d="M305 130L380 45L395 165Z" fill="url(#fn-fur)" stroke="#05070C" strokeWidth="5" />
        <path d="M315 135L370 80L380 155Z" fill="#05070C" opacity="0.9" />

        <path d="M350 210L430 240L435 275L345 310" fill="none" stroke="#35E0F0" strokeWidth="4" opacity="0.6" />
        <path d="M305 130L380 45L395 165" fill="none" stroke="#35E0F0" strokeWidth="3" opacity="0.5" />
        <path d="M140 230C140 160 190 120 250 120" fill="none" stroke="#FFB020" strokeWidth="4" opacity="0.4" />

        <path d="M255 210C270 198 292 200 305 214C288 228 268 226 255 215Z" fill="#F3EAD8" stroke="#05070C" strokeWidth="4" />
        <circle cx="282" cy="213" r="8" fill="url(#fn-eye)" />
        <circle cx="280" cy="210" r="2.5" fill="#FFF3E0" />
        <path d="M252 200L308 206" stroke="#05070C" strokeWidth="6" strokeLinecap="round" />
        <circle cx="345" cy="222" r="10" fill="none" stroke="#FF2E8B" strokeWidth="4" opacity="0.9" filter="url(#fn-soft)" />
        <path d="M338 229L352 215" stroke="#FF2E8B" strokeWidth="4" strokeLinecap="round" />

        <path d="M330 290C350 298 372 294 382 284" stroke="#05070C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M200 180C215 170 230 168 245 172M170 240C185 230 200 228 215 232" stroke="#E8B26A" strokeWidth="2" opacity="0.35" fill="none" />
      </g>
      <rect width="480" height="560" filter="url(#fn-grain)" opacity="0.2" />
    </svg>
  );
}

export function FoxPapel({ className, label }: ArtProps) {
  const head =
    "M140 230C140 170 185 135 245 135C295 135 330 165 340 205L430 235L435 270L345 305C325 335 295 350 250 350C190 350 145 310 145 255Z";
  const earLeft = "M180 175L130 55L240 130Z";
  const earRight = "M310 130L385 45L400 165Z";
  const cheek = "M145 270L110 315L160 305L125 350L185 320L195 345L220 315";
  const tail = "M110 300C40 330 30 430 100 460C160 486 200 440 180 400C210 420 240 390 225 360Z";

  return (
    <svg viewBox="0 0 480 560" className={className} {...frameProps(label)}>
      <defs>
        <filter id="fp-rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="fp-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.12" />
          </feComponentTransfer>
        </filter>
      </defs>

      <rect width="480" height="560" fill="#F3EAD8" />
      <rect width="480" height="560" filter="url(#fp-paper)" opacity="0.6" />
      <rect x="0" y="0" width="480" height="70" fill="#FF2E8B" opacity="0.92" />
      <rect x="0" y="70" width="480" height="8" fill="#35E0F0" opacity="0.85" />
      <text x="24" y="44" fontFamily="var(--font-mono), monospace" fontSize="10" fill="#F3EAD8" letterSpacing="3">
        NØVA / 04 · PAPEL
      </text>
      <text x="456" y="44" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#F3EAD8" letterSpacing="2">
        ZORRO DE PAPEL
      </text>

      <g transform="translate(-7,6)" opacity="0.5" fill="#FF2E8B" stroke="none">
        <path d={tail} />
        <path d={head} />
        <path d={earLeft} />
        <path d={earRight} />
        <path d={cheek} />
      </g>
      <g transform="translate(7,-5)" opacity="0.42" fill="#35E0F0" stroke="none">
        <path d={tail} />
        <path d={head} />
        <path d={earLeft} />
        <path d={earRight} />
        <path d={cheek} />
      </g>

      <g filter="url(#fp-rough)" stroke="#171310" strokeWidth="7" strokeLinejoin="round">
        <path d={tail} fill="#D96B2B" />
        <path d="M70 380C90 400 110 410 140 410" stroke="#171310" strokeWidth="4" opacity="0.6" fill="none" />
        <path d="M160 360L320 360L370 560L110 560Z" fill="#171310" />
        <path d={cheek} fill="#D96B2B" />
        <path d={head} fill="#D96B2B" />
        <path d="M340 235L430 235L435 270L345 300Z" fill="#F3EAD8" />
        <path d="M425 240L452 249L428 261Z" fill="#171310" />

        <path d={earLeft} fill="#D96B2B" />
        <path d="M175 160L150 95L215 135Z" fill="#171310" opacity="0.85" />
        <path d={earRight} fill="#D96B2B" />
        <path d="M320 135L375 80L385 155Z" fill="#171310" opacity="0.85" />

        <circle cx="285" cy="210" r="16" fill="#F3EAD8" />
        <circle cx="285" cy="210" r="7" fill="#171310" />
        <path d="M262 198C275 190 295 192 305 202" stroke="#171310" strokeWidth="6" fill="none" />
        <path d="M340 285C360 292 382 288 392 278" stroke="#171310" strokeWidth="5" fill="none" strokeLinecap="round" />

        <path d="M180 240L200 260M175 260L195 280M190 300L210 320" stroke="#171310" strokeWidth="3" opacity="0.4" />
        <path d="M250 380V480M280 380V480M310 380V480" stroke="#F3EAD8" strokeWidth="2" opacity="0.2" />
        <path d="M170 420L200 420M170 440L210 440" stroke="#F3EAD8" strokeWidth="3" opacity="0.25" />
      </g>

      <text x="440" y="530" textAnchor="end" fontFamily="var(--font-hand), Caveat, cursive" fontSize="28" fill="#FF2E8B" transform="rotate(-4 440 530)">
        la NØVA
      </text>
    </svg>
  );
}
