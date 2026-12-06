import { clsx } from "clsx";

export type MascotVariant =
  | "main"
  | "controller"
  | "headphones"
  | "promo"
  | "support"
  | "loading"
  | "campaign";

type Props = {
  variant?: MascotVariant;
  className?: string;
  label?: string;
};

export function Mascot({ variant = "main", className, label }: Props) {
  return (
    <svg
      viewBox="0 0 460 560"
      className={clsx("block", className)}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <radialGradient id="nx-halo" cx="50%" cy="42%" r="55%">
          <stop offset="0" stopColor="#A020F0" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#5B0E86" stopOpacity="0.18" />
          <stop offset="1" stopColor="#08080B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nx-jacket" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#3C3349" />
          <stop offset="0.5" stopColor="#211B2C" />
          <stop offset="1" stopColor="#0D0A13" />
        </linearGradient>
        <linearGradient id="nx-hood" x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#413552" />
          <stop offset="0.55" stopColor="#221B2F" />
          <stop offset="1" stopColor="#0D0A13" />
        </linearGradient>
        <linearGradient id="nx-face" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#5E5070" />
          <stop offset="0.55" stopColor="#362C44" />
          <stop offset="1" stopColor="#191320" />
        </linearGradient>
        <linearGradient id="nx-visor" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#00D9FF" />
          <stop offset="0.55" stopColor="#6BE8FF" />
          <stop offset="1" stopColor="#A020F0" />
        </linearGradient>
        <linearGradient id="nx-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8F8AA0" />
          <stop offset="0.5" stopColor="#4A4258" />
          <stop offset="1" stopColor="#B9B3C6" />
        </linearGradient>
        <linearGradient id="nx-tag" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B7FF00" />
          <stop offset="1" stopColor="#7BC400" />
        </linearGradient>
        <filter id="nx-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="nx-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <pattern id="nx-scan" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6H6" stroke="#08080B" strokeWidth="1" opacity="0.25" />
        </pattern>
      </defs>

      {/* graffiti backdrop */}
      <g opacity="0.5" fill="none" strokeLinecap="round">
        <path
          d="M28 470C62 402 40 330 92 268C126 226 120 178 168 140"
          stroke="#A020F0"
          strokeWidth="16"
          opacity="0.22"
        />
        <path
          d="M432 500C398 430 424 356 372 300"
          stroke="#00D9FF"
          strokeWidth="12"
          opacity="0.2"
        />
        <path d="M60 200C104 176 120 202 150 178" stroke="#B7FF00" strokeWidth="6" opacity="0.25" />
        <path d="M330 520C352 490 380 486 404 500" stroke="#F5F3EE" strokeWidth="4" opacity="0.18" />
        <circle cx="392" cy="196" r="4" fill="#00D9FF" opacity="0.6" stroke="none" />
        <circle cx="72" cy="330" r="3" fill="#B7FF00" opacity="0.6" stroke="none" />
      </g>
      <ellipse cx="230" cy="240" rx="215" ry="215" fill="url(#nx-halo)" />

      {/* figure */}
      <g>
        <ellipse cx="230" cy="360" rx="180" ry="120" fill="#A020F0" opacity="0.16" filter="url(#nx-soft)" />
        {/* jacket */}
        <path
          d="M52 560C58 470 66 402 96 366C124 334 176 318 230 318C284 318 336 334 364 366C394 402 402 470 408 560Z"
          fill="url(#nx-jacket)"
          stroke="#4B4059"
          strokeWidth="2.5"
        />
        {/* rim light */}
        <path
          d="M364 366C394 402 402 470 408 560"
          fill="none"
          stroke="#00D9FF"
          strokeWidth="2.5"
          opacity="0.35"
        />
        <path
          d="M96 366C66 402 58 470 52 560"
          fill="none"
          stroke="#A020F0"
          strokeWidth="2.5"
          opacity="0.45"
        />
        {/* inner hoodie */}
        <path d="M178 330 230 360 282 330 300 424 230 476 160 424Z" fill="#0E0C14" stroke="#262030" strokeWidth="1.5" />
        {/* zipper */}
        <path d="M230 372V560" stroke="#514A63" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M230 396l-7 12h14Z" fill="url(#nx-metal)" />
        {/* collar */}
        <path d="M150 330 196 316 216 374 170 396Z" fill="#1E1A28" stroke="#332C40" strokeWidth="1.5" />
        <path d="M310 330 264 316 244 374 290 396Z" fill="#1E1A28" stroke="#332C40" strokeWidth="1.5" />
        <path d="M196 316 216 374M264 316 244 374" stroke="#7A6A93" strokeWidth="2" opacity="0.6" />
        <path d="M206 356c-2 26 2 44 6 58M254 356c2 26-2 44-6 58" stroke="#B9B3C6" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
        <circle cx="212" cy="418" r="4" fill="#B9B3C6" opacity="0.8" />
        <circle cx="248" cy="418" r="4" fill="#B9B3C6" opacity="0.8" />
        <path d="M96 470c26 10 44 34 50 62M364 470c-26 10-44 34-50 62" stroke="#8C7BA8" strokeWidth="2" opacity="0.35" fill="none" />
        {/* patches */}
        <g transform="rotate(-8 128 446)">
          <rect x="96" y="422" width="64" height="48" fill="#120F18" stroke="#B7FF00" strokeOpacity="0.55" />
          <text x="128" y="454" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="24" fill="#B7FF00">
            NX
          </text>
        </g>
        <g transform="rotate(7 340 486)" opacity="0.8">
          <rect x="312" y="466" width="58" height="40" fill="#120F18" stroke="#00D9FF" strokeOpacity="0.4" />
          <g stroke="#F5F3EE" strokeOpacity="0.5" strokeWidth="2">
            <path d="M320 476v20M326 476v20M332 476v20M338 476v20M344 476v20M350 476v20M356 476v20M362 476v20" />
          </g>
        </g>
        {/* chain */}
        <path
          d="M202 300C208 340 220 358 230 358C240 358 252 340 258 300"
          fill="none"
          stroke="url(#nx-metal)"
          strokeWidth="3.5"
          strokeDasharray="1 5"
          strokeLinecap="round"
        />

        {/* hood */}
        <path
          d="M140 302C118 250 120 160 152 112C176 76 204 62 230 62C256 62 284 76 308 112C340 160 342 250 320 302C300 322 270 328 230 328C190 328 160 322 140 302Z"
          fill="url(#nx-hood)"
          stroke="#514563"
          strokeWidth="2.5"
        />
        <path
          d="M152 296C132 240 134 166 162 124C184 92 206 78 230 78C254 78 276 92 298 124C326 166 328 240 308 296"
          fill="none"
          stroke="#A020F0"
          strokeWidth="2"
          opacity="0.35"
        />

        {/* neck */}
        <rect x="204" y="280" width="52" height="56" rx="18" fill="#1A1522" />

        {/* head */}
        <path
          d="M168 150C168 112 196 96 230 96C264 96 292 112 292 150V214C292 262 264 288 230 288C196 288 168 262 168 214Z"
          fill="url(#nx-face)"
        />
        {/* hair */}
        <path
          d="M164 150 176 116 188 140 200 104 212 134 226 98 238 134 250 104 262 140 276 116 292 150 286 160C270 148 250 142 230 142C210 142 188 148 172 162Z"
          fill="#0A090E"
        />
        <path d="M196 122 210 108 216 124Z" fill="#3A3348" opacity="0.5" />

        {/* visor */}
        <g>
          <path
            d="M172 152C196 142 264 142 288 152V186C264 198 196 198 172 186Z"
            fill="url(#nx-visor)"
            filter="url(#nx-glow)"
            opacity="0.55"
          />
          <path
            d="M172 152C196 142 264 142 288 152V186C264 198 196 198 172 186Z"
            fill="url(#nx-visor)"
          />
          <path
            d="M172 152C196 142 264 142 288 152V186C264 198 196 198 172 186Z"
            fill="url(#nx-scan)"
            opacity="0.5"
          />
          <path
            d="M180 157C202 149 258 149 280 157"
            stroke="#F5F3EE"
            strokeWidth="2"
            opacity="0.45"
            fill="none"
          />
        </g>

        {/* mask */}
        <path
          d="M170 196C196 206 264 206 290 196V226C290 268 262 292 230 292C198 292 170 268 170 226Z"
          fill="#15121B"
          stroke="#332C40"
          strokeWidth="1.5"
        />
        <g stroke="#00D9FF" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.55" fill="none">
          <path d="M180 220C202 230 258 230 280 220" />
          <path d="M184 246C204 256 256 256 276 246" />
        </g>
        <g fill="#08080B" opacity="0.8">
          <circle cx="212" cy="264" r="3" />
          <circle cx="230" cy="268" r="3" />
          <circle cx="248" cy="264" r="3" />
        </g>

        {/* ear hardware */}
        <circle cx="166" cy="202" r="13" fill="#1B1722" stroke="url(#nx-metal)" strokeWidth="2" />
        <circle cx="294" cy="202" r="13" fill="#1B1722" stroke="url(#nx-metal)" strokeWidth="2" />
        <circle cx="166" cy="202" r="4" fill="#00D9FF" opacity="0.85" />
        <circle cx="294" cy="202" r="4" fill="#00D9FF" opacity="0.85" />
        <circle cx="306" cy="228" r="9" fill="none" stroke="url(#nx-metal)" strokeWidth="2.5" />
        <path d="M172 296c14 10 34 16 58 16s44-6 58-16" fill="none" stroke="#00D9FF" strokeWidth="2" opacity="0.25" />
      </g>

      {variant === "controller" && (
        <g>
          <path
            d="M150 452C158 438 172 436 182 446L196 462C206 472 254 472 264 462L278 446C288 436 302 438 310 452C320 470 322 500 312 514C302 528 286 522 276 510L264 496C250 488 210 488 196 496L184 510C174 522 158 528 148 514C138 500 140 470 150 452Z"
            fill="#1C1924"
            stroke="#453D58"
            strokeWidth="2"
          />
          <circle cx="286" cy="470" r="7" fill="#B7FF00" />
          <circle cx="272" cy="484" r="7" fill="#00D9FF" />
          <circle cx="300" cy="484" r="7" fill="#A020F0" />
          <circle cx="286" cy="498" r="7" fill="#F5F3EE" opacity="0.85" />
          <g fill="#5C5470">
            <rect x="166" y="470" width="12" height="34" rx="3" />
            <rect x="155" y="481" width="34" height="12" rx="3" />
          </g>
          <path d="M196 468h20" stroke="#00D9FF" strokeWidth="3" opacity="0.6" />
        </g>
      )}

      {variant === "headphones" && (
        <g>
          <path
            d="M156 196C156 124 188 90 230 90C272 90 304 124 304 196"
            fill="none"
            stroke="#221D2C"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M156 196C156 124 188 90 230 90C272 90 304 124 304 196"
            fill="none"
            stroke="#00D9FF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />
          <rect x="132" y="172" width="38" height="72" rx="16" fill="#1B1722" stroke="url(#nx-metal)" strokeWidth="2" />
          <rect x="290" y="172" width="38" height="72" rx="16" fill="#1B1722" stroke="url(#nx-metal)" strokeWidth="2" />
          <ellipse cx="151" cy="208" rx="7" ry="18" fill="#A020F0" opacity="0.7" />
          <ellipse cx="309" cy="208" rx="7" ry="18" fill="#00D9FF" opacity="0.7" />
        </g>
      )}

      {variant === "promo" && (
        <g>
          <path
            d="M318 372C338 344 360 306 374 276L410 292C396 326 374 370 352 400Z"
            fill="url(#nx-jacket)"
            stroke="#332C40"
            strokeWidth="2"
          />
          <circle cx="394" cy="278" r="20" fill="#241D2E" stroke="#4A4258" strokeWidth="2" />
          <path d="M404 266 420 240" stroke="#241D2E" strokeWidth="16" strokeLinecap="round" />
          <g transform="rotate(-6 96 148)">
            <rect x="26" y="106" width="146" height="76" fill="url(#nx-tag)" />
            <path d="M26 106h146l-10 12H26Z" fill="#08080B" opacity="0.25" />
            <text x="99" y="140" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="26" fill="#08080B">
              PROMO
            </text>
            <text x="99" y="164" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="2" fill="#08080B">
              NØVIX
            </text>
          </g>
          <path d="M60 190C96 214 128 226 160 232" stroke="#B7FF00" strokeWidth="2" strokeDasharray="6 6" fill="none" opacity="0.6" />
        </g>
      )}

      {variant === "support" && (
        <g>
          <path
            d="M156 196C156 128 188 96 230 96C272 96 304 128 304 196"
            fill="none"
            stroke="#221D2C"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <rect x="134" y="180" width="32" height="56" rx="14" fill="#1B1722" stroke="url(#nx-metal)" strokeWidth="2" />
          <path
            d="M146 236C146 262 168 274 196 274"
            fill="none"
            stroke="#4A4258"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="200" cy="274" r="8" fill="#B7FF00" />
          <g transform="translate(296 76)">
            <path d="M0 0h124a12 12 0 0 1 12 12v58a12 12 0 0 1-12 12H44l-20 20v-20H12A12 12 0 0 1 0 70Z" fill="#0D0B12" stroke="#00D9FF" strokeWidth="2" />
            <g fill="#00D9FF">
              <circle cx="38" cy="41" r="5" />
              <circle cx="62" cy="41" r="5" />
              <circle cx="86" cy="41" r="5" />
            </g>
          </g>
        </g>
      )}

      {variant === "campaign" && (
        <g>
          <g transform="rotate(18 316 430)">
            <rect x="296" y="392" width="44" height="96" rx="8" fill="#1B1722" stroke="#4A4258" strokeWidth="2" />
            <rect x="302" y="410" width="32" height="40" fill="#B7FF00" opacity="0.85" />
            <rect x="306" y="374" width="24" height="22" rx="4" fill="url(#nx-metal)" />
          </g>
          <g fill="#00D9FF">
            <circle cx="358" cy="372" r="3" opacity="0.9" />
            <circle cx="376" cy="352" r="2.5" opacity="0.8" />
            <circle cx="390" cy="378" r="2" opacity="0.7" />
            <circle cx="366" cy="336" r="2" opacity="0.6" />
          </g>
          <g fill="#B7FF00">
            <circle cx="344" cy="344" r="2" opacity="0.8" />
            <circle cx="386" cy="330" r="2.5" opacity="0.7" />
          </g>
        </g>
      )}

      {variant === "loading" && (
        <g>
          <circle
            cx="230"
            cy="230"
            r="196"
            fill="none"
            stroke="#A020F0"
            strokeWidth="2"
            strokeDasharray="18 26"
            opacity="0.55"
            className="spin-slow"
            style={{ transformOrigin: "230px 230px" }}
          />
          <circle cx="230" cy="34" r="5" fill="#B7FF00" />
        </g>
      )}

      {/* floor shadow */}
      <ellipse cx="230" cy="556" rx="150" ry="14" fill="#000" opacity="0.55" filter="url(#nx-soft)" />
    </svg>
  );
}
