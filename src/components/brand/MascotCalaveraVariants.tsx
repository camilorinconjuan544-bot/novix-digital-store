"use client";

import { DialLogo } from "@/components/brand/DialLogo";

export type CalaveraVariant = "polish" | "neon" | "volume" | "store";

type Palette = {
  bg0: string;
  bg1: string;
  bg2: string;
  halo: string;
  grid: string;
  bone0: string;
  bone1: string;
  bone2: string;
  boneShade: string;
  ink: string;
  fur0: string;
  fur1: string;
  fur2: string;
  coat0: string;
  coat1: string;
  coat2: string;
  shirt0: string;
  shirt1: string;
  accent: string;
  accent2: string;
  accent3: string;
  gold0: string;
  gold1: string;
  gold2: string;
  glass0: string;
  glass1: string;
  glass2: string;
  glassShine: string;
  cream: string;
};

const PALETTES: Record<"polish" | "neon" | "volume", Palette> = {
  polish: {
    bg0: "#12324A",
    bg1: "#0B1822",
    bg2: "#070707",
    halo: "#35E0F0",
    grid: "#35E0F0",
    bone0: "#FBF4E4",
    bone1: "#E8DCC8",
    bone2: "#C7B596",
    boneShade: "#B5A17F",
    ink: "#0B0A09",
    fur0: "#2B3038",
    fur1: "#15181D",
    fur2: "#08090B",
    coat0: "#2B3038",
    coat1: "#15181D",
    coat2: "#08090B",
    shirt0: "#F3EAD8",
    shirt1: "#CDBB9C",
    accent: "#1F3BE8",
    accent2: "#35E0F0",
    accent3: "#FFB020",
    gold0: "#D9A441",
    gold1: "#F6E3B4",
    gold2: "#8C5E19",
    glass0: "#1F3BE8",
    glass1: "#0D6E8A",
    glass2: "#0A1524",
    glassShine: "#A8F7FF",
    cream: "#FFF3E0",
  },
  neon: {
    bg0: "#3A0E5A",
    bg1: "#160A28",
    bg2: "#07060B",
    halo: "#FF2E8B",
    grid: "#00E5FF",
    bone0: "#FFF7E8",
    bone1: "#EAD8C0",
    bone2: "#C9A98A",
    boneShade: "#A98368",
    ink: "#08070C",
    fur0: "#3A1D5C",
    fur1: "#1D1030",
    fur2: "#0A0710",
    coat0: "#2B1848",
    coat1: "#150C24",
    coat2: "#08060E",
    shirt0: "#FFF3E0",
    shirt1: "#D8B9C9",
    accent: "#FF2E8B",
    accent2: "#00E5FF",
    accent3: "#D8FF3E",
    gold0: "#D8FF3E",
    gold1: "#E9FFA8",
    gold2: "#6E9900",
    glass0: "#FF2E8B",
    glass1: "#7A1FC0",
    glass2: "#120A1E",
    glassShine: "#B7FFEA",
    cream: "#FFF3E0",
  },
  volume: {
    bg0: "#2A1B12",
    bg1: "#120D0A",
    bg2: "#080706",
    halo: "#E8B26A",
    grid: "#D9A441",
    bone0: "#FFF8E9",
    bone1: "#E7D5B8",
    bone2: "#B9996F",
    boneShade: "#96744F",
    ink: "#0A0806",
    fur0: "#3B2A20",
    fur1: "#211711",
    fur2: "#0C0907",
    coat0: "#2A2E38",
    coat1: "#15171D",
    coat2: "#08090C",
    shirt0: "#F6E9D0",
    shirt1: "#C9AF88",
    accent: "#1F3BE8",
    accent2: "#6FD8E8",
    accent3: "#E8B26A",
    gold0: "#D9A441",
    gold1: "#F8E3B0",
    gold2: "#7A4E12",
    glass0: "#1E3A9E",
    glass1: "#2A8AA8",
    glass2: "#0A1A2A",
    glassShine: "#D8FBFF",
    cream: "#FFF6E6",
  },
};

const MODES = {
  polish: { palette: PALETTES.polish, bg: "print", eye: "phi", texture: "halftone" },
  neon: { palette: PALETTES.neon, bg: "neon", eye: "glow", texture: "scan" },
  volume: { palette: PALETTES.volume, bg: "volume", eye: "lens", texture: "none" },
  store: { palette: PALETTES.polish, bg: "none", eye: "phi", texture: "halftone" },
} as const;

const CURLS: [number, number, number][] = [
  [190, 200, 26],
  [170, 250, 30],
  [168, 312, 28],
  [182, 372, 30],
  [212, 424, 26],
  [254, 462, 28],
  [304, 480, 26],
  [356, 480, 30],
  [404, 460, 28],
  [444, 426, 26],
  [470, 380, 30],
  [486, 328, 26],
  [482, 272, 30],
  [462, 222, 26],
  [426, 184, 30],
  [380, 160, 26],
  [332, 152, 30],
  [282, 160, 26],
  [238, 178, 30],
];

const SKULL =
  "M246 240C254 190 294 164 332 168C382 168 420 198 430 242C440 286 424 330 396 354L360 372L360 404C360 430 330 440 304 424L300 382C270 366 246 336 238 302C232 278 238 256 246 240Z";
const SNOUT = "M344 286C400 286 456 306 488 332C472 366 432 392 382 398L350 398Z";
const JAW = "M350 380C388 382 428 392 454 410C442 432 414 444 382 440L350 436Z";

type ArtProps = {
  variant?: CalaveraVariant;
  className?: string;
  label?: string;
  background?: boolean;
  idPrefix?: string;
};

export function CalaveraArt({
  variant = "polish",
  className,
  label,
  background = true,
  idPrefix,
}: ArtProps) {
  const mode = MODES[variant];
  const p = mode.palette;
  const id = idPrefix ?? variant;
  const isNeon = variant === "neon";
  const isVolume = variant === "volume";

  return (
    <svg
      viewBox="0 0 640 800"
      className={className}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="58%" cy="32%" r="78%">
          <stop offset="0" stopColor={p.bg0} />
          <stop offset="0.42" stopColor={p.bg1} />
          <stop offset="1" stopColor={p.bg2} />
        </radialGradient>
        <radialGradient id={`${id}-halo`} cx="50%" cy="42%" r="55%">
          <stop offset="0" stopColor={p.halo} stopOpacity="0.55" />
          <stop offset="0.58" stopColor={p.halo} stopOpacity="0.16" />
          <stop offset="1" stopColor={p.halo} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-bone`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={p.bone0} />
          <stop offset="0.55" stopColor={p.bone1} />
          <stop offset="1" stopColor={p.bone2} />
        </linearGradient>
        <linearGradient id={`${id}-bone-shadow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bone1} />
          <stop offset="1" stopColor={p.boneShade} />
        </linearGradient>
        <linearGradient id={`${id}-fur`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor={p.fur0} />
          <stop offset="0.55" stopColor={p.fur1} />
          <stop offset="1" stopColor={p.fur2} />
        </linearGradient>
        <linearGradient id={`${id}-coat`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor={p.coat0} />
          <stop offset="0.45" stopColor={p.coat1} />
          <stop offset="1" stopColor={p.coat2} />
        </linearGradient>
        <linearGradient id={`${id}-coat-light`} x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0" stopColor={p.coat0} />
          <stop offset="0.4" stopColor={p.coat1} />
          <stop offset="1" stopColor={p.coat2} />
        </linearGradient>
        <linearGradient id={`${id}-shirt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.shirt0} />
          <stop offset="1" stopColor={p.shirt1} />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.gold1} />
          <stop offset="0.45" stopColor={p.gold0} />
          <stop offset="1" stopColor={p.gold2} />
        </linearGradient>
        <linearGradient id={`${id}-lens`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.glass2} />
          <stop offset="0.5" stopColor={p.glass1} />
          <stop offset="1" stopColor={p.glass2} />
        </linearGradient>
        <linearGradient id={`${id}-volume-light`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="0.72" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
        <pattern id={`${id}-halftone`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill={p.cream} opacity="0.18" />
        </pattern>
        <pattern
          id={`${id}-hatch`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <path d="M0 8L8 0" stroke={p.ink} strokeWidth="1.2" opacity="0.35" />
        </pattern>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={p.grid} strokeWidth="0.6" opacity="0.12" />
        </pattern>
        <pattern id={`${id}-scan`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6H6" stroke={p.ink} strokeWidth="1" opacity="0.35" />
        </pattern>
        <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation={isNeon ? "9" : "5"} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${id}-soft`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-drop`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor={p.ink} floodOpacity="0.55" />
        </filter>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.22" />
          </feComponentTransfer>
        </filter>
      </defs>

      {background && mode.bg === "print" && (
        <g>
          <rect width="640" height="800" fill={`url(#${id}-bg)`} />
          <rect width="640" height="800" fill={`url(#${id}-grid)`} opacity="0.6" />
          <circle cx="360" cy="330" r="270" fill={`url(#${id}-halo)`} filter={`url(#${id}-soft)`} />
          <circle
            cx="360"
            cy="330"
            r="262"
            fill="none"
            stroke={p.accent2}
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <circle
            cx="360"
            cy="330"
            r="226"
            fill="none"
            stroke={p.gold0}
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <rect width="640" height="800" fill={`url(#${id}-halftone)`} opacity="0.5" />
        </g>
      )}

      {background && mode.bg === "neon" && (
        <g>
          <rect width="640" height="800" fill={`url(#${id}-bg)`} />
          <rect width="640" height="800" fill={`url(#${id}-grid)`} opacity="0.7" />
          <circle cx="360" cy="330" r="280" fill={`url(#${id}-halo)`} filter={`url(#${id}-soft)`} />
          <circle
            cx="360"
            cy="320"
            r="236"
            fill="none"
            stroke={p.accent2}
            strokeWidth="2"
            opacity="0.35"
            filter={`url(#${id}-glow)`}
          />
          <circle
            cx="360"
            cy="320"
            r="206"
            fill="none"
            stroke={p.accent}
            strokeWidth="1.5"
            opacity="0.35"
            strokeDasharray="3 10"
          />
          <path
            d="M0 650h60v-80h30v80h40v-120h40v120h50v-60h30v60h40v-140h45v140h35v-90h40v90h45v-70h35v70h40v-120h35v120h45v-60h30v60h50v-90h40v90h0v150H0Z"
            fill={p.ink}
            opacity="0.55"
          />
          <path d="M120 0L260 560L200 560Z" fill={p.accent2} opacity="0.08" />
          <path d="M520 0L420 560L480 560Z" fill={p.accent} opacity="0.08" />
          <path
            d="M320 40L320 760"
            stroke={p.accent3}
            strokeWidth="1"
            opacity="0.2"
            strokeDasharray="3 9"
          />
          <rect width="640" height="800" fill={`url(#${id}-scan)`} opacity="0.2" />
        </g>
      )}

      {background && mode.bg === "volume" && (
        <g>
          <rect width="640" height="800" fill={`url(#${id}-bg)`} />
          <ellipse
            cx="330"
            cy="280"
            rx="300"
            ry="320"
            fill={`url(#${id}-halo)`}
            filter={`url(#${id}-soft)`}
          />
          <ellipse cx="230" cy="180" rx="190" ry="230" fill={p.bone0} opacity="0.1" filter={`url(#${id}-soft)`} />
          <ellipse cx="470" cy="600" rx="190" ry="160" fill={p.accent} opacity="0.1" filter={`url(#${id}-soft)`} />
          <rect width="640" height="800" filter={`url(#${id}-grain)`} opacity="0.18" />
          <rect
            width="640"
            height="800"
            fill="none"
            stroke={p.ink}
            strokeWidth="120"
            opacity="0.22"
            filter={`url(#${id}-soft)`}
          />
        </g>
      )}

      <g filter={isVolume ? `url(#${id}-drop)` : undefined}>
        {/* MANE / FUR */}
        <g>
          <path
            d="M158 232C128 286 136 374 178 432C210 478 262 506 322 506C392 506 452 476 484 414C520 346 506 254 464 204C424 156 372 126 320 126C258 126 198 164 158 232Z"
            fill={`url(#${id}-fur)`}
            stroke={p.ink}
            strokeWidth="3"
          />
          <path
            d="M452 210C486 264 494 344 466 402C440 454 392 482 334 486"
            fill="none"
            stroke={p.accent2}
            strokeWidth="3"
            opacity="0.5"
          />
          <path
            d="M170 256C148 302 154 362 186 408"
            fill="none"
            stroke={isNeon ? p.accent : p.accent3}
            strokeWidth="2"
            opacity="0.45"
          />
          {CURLS.map(([cx, cy, r], index) => (
            <g key={`curl-${index}`}>
              <circle cx={cx} cy={cy} r={r} fill={p.fur1} stroke={p.ink} strokeWidth="2" />
              <path
                d={`M${cx - r * 0.5} ${cy + r * 0.2}C${cx - r * 0.2} ${cy - r * 0.5} ${cx + r * 0.5} ${cy - r * 0.2} ${cx + r * 0.3} ${cy + r * 0.4}`}
                fill="none"
                stroke={p.gold0}
                strokeWidth="1.4"
                opacity={isNeon ? "0.4" : "0.25"}
              />
            </g>
          ))}
        </g>

        {/* EARS */}
        <path
          d="M232 190L176 62L288 132Z"
          fill={`url(#${id}-bone)`}
          stroke={p.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M226 166L196 92L264 132Z" fill={p.fur1} stroke={p.ink} strokeWidth="2" />
        <path
          d="M408 190L466 54L352 132Z"
          fill={`url(#${id}-bone)`}
          stroke={p.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M416 166L446 86L376 132Z" fill={p.fur1} stroke={p.ink} strokeWidth="2" />
        <circle cx="462" cy="152" r="12" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="4" />
        <path d="M462 140V128" stroke={`url(#${id}-gold)`} strokeWidth="3" />

        {/* SKULL */}
        <path
          d={SKULL}
          fill={`url(#${id}-bone)`}
          stroke={p.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d={SNOUT}
          fill={`url(#${id}-bone)`}
          stroke={p.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M300 300C320 312 344 316 364 310" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.25" />
        <path d="M282 232C300 218 322 214 342 220" fill="none" stroke={p.bone0} strokeWidth="4" opacity="0.6" />
        <path d="M410 230C430 246 438 268 434 292" fill="none" stroke={p.bone0} strokeWidth="3" opacity="0.35" />
        <path d="M262 338C278 356 300 368 324 372" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.3" />
        <path d="M270 270C276 260 286 254 296 254" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.35" />
        <path d="M268 286C274 296 282 302 292 304" fill="none" stroke={p.ink} strokeWidth="1.5" opacity="0.25" />
        <path d="M252 320C258 330 266 336 276 340" fill="none" stroke={p.ink} strokeWidth="1.5" opacity="0.25" />
        {isVolume && (
          <>
            <path d={SKULL} fill={`url(#${id}-volume-light)`} opacity="0.8" />
            <path d={SNOUT} fill={`url(#${id}-volume-light)`} opacity="0.6" />
            <path
              d="M250 250C258 200 296 174 334 178C380 178 416 204 426 242"
              fill="none"
              stroke={p.bone0}
              strokeWidth="8"
              opacity="0.55"
            />
            <path
              d="M424 300C428 324 416 344 396 356"
              fill="none"
              stroke={p.accent2}
              strokeWidth="5"
              opacity="0.55"
            />
            <path
              d="M244 270C240 300 248 328 264 348"
              fill="none"
              stroke={p.ink}
              strokeWidth="10"
              opacity="0.18"
              filter={`url(#${id}-soft)`}
            />
          </>
        )}

        {/* EYE SOCKETS */}
        <ellipse cx="286" cy="282" rx="34" ry="38" fill={p.ink} />
        <ellipse cx="378" cy="282" rx="34" ry="38" fill={p.ink} />
        <ellipse cx="286" cy="282" rx="20" ry="24" fill={p.accent2} opacity={isNeon ? "0.5" : "0.3"} filter={`url(#${id}-glow)`} />
        <ellipse cx="378" cy="282" rx="20" ry="24" fill={p.accent2} opacity={isNeon ? "0.5" : "0.3"} filter={`url(#${id}-glow)`} />
        <circle cx="286" cy="282" r="5" fill={p.gold0} />
        <circle cx="378" cy="282" r="5" fill={p.gold0} />

        {/* SUNGLASSES */}
        <path
          d="M248 252C248 244 254 238 262 238H312C320 238 326 244 326 252V300C326 310 318 318 308 318H268C258 318 250 310 250 300Z"
          fill={p.glass0}
          stroke={p.ink}
          strokeWidth="4"
        />
        <path
          d="M342 252C342 244 348 238 356 238H406C414 238 420 244 420 252V300C420 310 412 318 402 318H362C352 318 344 310 344 300Z"
          fill={p.glass0}
          stroke={p.ink}
          strokeWidth="4"
        />
        <path d="M326 258H344" stroke={p.gold0} strokeWidth="6" strokeLinecap="round" />
        <path d="M250 258L226 250M420 258L444 250" stroke={p.gold0} strokeWidth="5" strokeLinecap="round" />
        <path
          d="M256 248C264 244 276 244 286 248L280 306C272 310 262 308 256 302Z"
          fill={`url(#${id}-lens)`}
        />
        <path
          d="M350 248C358 244 370 244 380 248L374 306C366 310 356 308 350 302Z"
          fill={`url(#${id}-lens)`}
        />
        <path d="M260 252L282 250L276 270L258 272Z" fill={p.glassShine} opacity="0.55" />
        <path d="M354 252L376 250L370 270L352 272Z" fill={p.glassShine} opacity="0.55" />
        <path d="M264 292L282 290" stroke={p.glassShine} strokeWidth="3" opacity="0.5" />
        <path d="M358 292L376 290" stroke={p.glassShine} strokeWidth="3" opacity="0.5" />

        {/* Ø EYE */}
        <g filter={`url(#${id}-glow)`} opacity={isVolume ? "0.9" : "1"}>
          <circle
            cx="381"
            cy="278"
            r="16"
            fill="none"
            stroke={mode.eye === "glow" ? p.accent3 : p.cream}
            strokeWidth="5"
          />
          <path
            d="M370 289L392 267"
            stroke={mode.eye === "glow" ? p.accent3 : p.cream}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* NOSE / JAW / TEETH */}
        {isVolume && (
          <ellipse cx="356" cy="432" rx="86" ry="22" fill={p.ink} opacity="0.42" filter={`url(#${id}-soft)`} />
        )}
        <path
          d="M470 334C482 338 488 346 486 354C480 362 468 364 458 358C456 350 460 342 470 334Z"
          fill={p.ink}
        />
        <path d="M458 356C468 362 480 360 486 352" fill="none" stroke={p.gold0} strokeWidth="2" />
        <path
          d={JAW}
          fill={`url(#${id}-bone)`}
          stroke={p.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {isVolume && <path d={JAW} fill={`url(#${id}-volume-light)`} opacity="0.55" />}
        <path d="M358 392H444" stroke={p.ink} strokeWidth="3" />
        {Array.from({ length: 8 }).map((_, index) => (
          <line
            key={`tooth-${index}`}
            x1={364 + index * 10}
            y1="392"
            x2={364 + index * 10}
            y2="410"
            stroke={p.ink}
            strokeWidth="2"
            opacity="0.75"
          />
        ))}
        <path d="M404 393H414V408H404Z" fill={`url(#${id}-gold)`} stroke={p.ink} strokeWidth="1.5" />
        <path d="M360 420C390 428 420 424 442 412" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.45" />

        {/* NECK / VERTEBRAE */}
        <path
          d="M306 420L334 420L342 506L300 506Z"
          fill={`url(#${id}-bone-shadow)`}
          stroke={p.ink}
          strokeWidth="3"
        />
        {[0, 1, 2, 3].map((index) => (
          <path
            key={`vert-${index}`}
            d={`M304 ${438 + index * 18}C316 ${432 + index * 18} 328 ${432 + index * 18} 340 ${438 + index * 18}`}
            fill="none"
            stroke={p.ink}
            strokeWidth="3"
            opacity="0.6"
          />
        ))}

        {/* COAT */}
        <path
          d="M80 548C140 508 220 492 320 492C420 492 500 508 560 548L590 800H50Z"
          fill={`url(#${id}-coat)`}
          stroke={p.ink}
          strokeWidth="4"
        />
        {isVolume && (
          <path
            d="M80 548C140 508 220 492 320 492C420 492 500 508 560 548L590 800H50Z"
            fill={`url(#${id}-volume-light)`}
            opacity="0.35"
          />
        )}
        <path
          d="M80 548C140 508 220 492 320 492C420 492 500 508 560 548"
          fill="none"
          stroke={p.accent2}
          strokeWidth="2"
          opacity="0.35"
        />
        <path
          d="M214 510L320 620L426 510L392 492H248Z"
          fill={`url(#${id}-shirt)`}
          stroke={p.ink}
          strokeWidth="3"
        />
        {[0, 1, 2].map((index) => (
          <path
            key={`stripe-${index}`}
            d={`M252 ${522 + index * 28}L320 ${590 + index * 20}L388 ${522 + index * 28}`}
            fill="none"
            stroke={p.accent}
            strokeWidth="4"
            opacity="0.7"
          />
        ))}
        <path
          d="M214 510L150 560L240 660L300 600Z"
          fill={`url(#${id}-coat-light)`}
          stroke={p.ink}
          strokeWidth="3"
        />
        <path
          d="M426 510L490 560L400 660L340 600Z"
          fill={`url(#${id}-coat-light)`}
          stroke={p.ink}
          strokeWidth="3"
        />
        <path d="M250 492L214 510L300 620L320 600Z" fill={p.coat2} stroke={p.ink} strokeWidth="3" />
        <path d="M390 492L426 510L340 620L320 600Z" fill={p.coat2} stroke={p.ink} strokeWidth="3" />
        <path d="M320 600V760" stroke={`url(#${id}-gold)`} strokeWidth="4" />
        <path
          d="M320 600L300 620L320 760L340 620Z"
          fill="none"
          stroke={p.ink}
          strokeWidth="2"
          opacity="0.6"
        />
        <path d="M152 570C190 620 210 690 206 780" fill="none" stroke={p.accent2} strokeWidth="1.5" opacity="0.2" />
        <path d="M488 570C450 620 430 690 434 780" fill="none" stroke={p.accent} strokeWidth="1.5" opacity="0.2" />
        <path d="M100 580C120 650 120 720 110 790" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.35" />
        <path d="M540 580C520 650 520 720 530 790" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.35" />
        {isVolume && (
          <>
            <path
              d="M80 548C140 508 220 492 320 492"
              fill="none"
              stroke={p.bone0}
              strokeWidth="5"
              opacity="0.32"
            />
            <path
              d="M560 548C500 508 420 492 320 492"
              fill="none"
              stroke={p.accent2}
              strokeWidth="4"
              opacity="0.28"
            />
          </>
        )}

        {/* CHAIN */}
        <path
          d="M246 500C270 570 300 610 320 620C340 610 370 570 394 500"
          fill="none"
          stroke={`url(#${id}-gold)`}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="320" cy="628" r="17" fill={p.ink} stroke={`url(#${id}-gold)`} strokeWidth="5" />
        <path d="M320 616V640" stroke={`url(#${id}-gold)`} strokeWidth="4" />
        <circle cx="320" cy="628" r="7" fill="none" stroke={p.gold1} strokeWidth="2" />

        {/* HEADPHONES */}
        <path
          d="M190 492C190 452 250 426 320 426C390 426 450 452 450 492"
          fill="none"
          stroke={p.ink}
          strokeWidth="18"
        />
        <path
          d="M190 492C190 452 250 426 320 426C390 426 450 452 450 492"
          fill="none"
          stroke={p.accent}
          strokeWidth="10"
        />
        <path
          d="M190 492C190 452 250 426 320 426C390 426 450 452 450 492"
          fill="none"
          stroke={p.accent2}
          strokeWidth="3"
          opacity="0.7"
        />
        <rect x="158" y="484" width="50" height="78" rx="14" fill={p.ink} stroke={p.gold0} strokeWidth="3" />
        <rect x="432" y="484" width="50" height="78" rx="14" fill={p.ink} stroke={p.gold0} strokeWidth="3" />
        <rect x="168" y="494" width="30" height="58" rx="8" fill={p.accent} />
        <rect x="442" y="494" width="30" height="58" rx="8" fill={p.accent} />
        <text
          x="183"
          y="530"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="7"
          fill={p.gold0}
        >
          NØ
        </text>
        <text
          x="457"
          y="530"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="7"
          fill={p.gold0}
        >
          VX
        </text>
        <path d="M482 560C520 590 540 630 532 680" fill="none" stroke={p.ink} strokeWidth="5" />
        <path d="M482 560C520 590 540 630 532 680" fill="none" stroke={p.accent2} strokeWidth="1.5" opacity="0.5" />

        {/* HAND + CASSETTE */}
        <g>
          {isVolume && (
            <ellipse cx="505" cy="600" rx="70" ry="20" fill={p.ink} opacity="0.28" filter={`url(#${id}-soft)`} />
          )}
          <path
            d="M482 518L560 574L520 630L462 580Z"
            fill={`url(#${id}-coat-light)`}
            stroke={p.ink}
            strokeWidth="3"
          />
          <path d="M500 570L462 520" stroke={p.ink} strokeWidth="24" strokeLinecap="round" />
          <path d="M500 570L462 520" stroke={p.bone1} strokeWidth="16" strokeLinecap="round" />
          <path
            d="M466 542C468 522 480 510 498 508C512 506 524 514 528 528C532 544 522 558 506 564C488 570 470 560 466 542Z"
            fill={`url(#${id}-bone)`}
            stroke={p.ink}
            strokeWidth="3"
          />
          <path d="M500 522C512 512 524 512 532 520" fill="none" stroke={p.ink} strokeWidth="12" strokeLinecap="round" />
          <path d="M500 522C512 512 524 512 532 520" fill="none" stroke={p.bone0} strokeWidth="7" strokeLinecap="round" />
          {isNeon && (
            <rect
              x="462"
              y="512"
              width="92"
              height="58"
              rx="5"
              fill={p.accent2}
              opacity="0.25"
              filter={`url(#${id}-glow)`}
              transform="rotate(-12 507 538)"
            />
          )}
          <g transform="rotate(-12 507 538)">
            <rect x="462" y="512" width="92" height="58" rx="5" fill={p.cream} stroke={p.ink} strokeWidth="3" />
            <rect x="472" y="520" width="72" height="26" rx="3" fill={p.glass0} stroke={p.ink} strokeWidth="2" />
            <circle cx="490" cy="533" r="8" fill={p.ink} stroke={p.accent2} strokeWidth="2" />
            <circle cx="526" cy="533" r="8" fill={p.ink} stroke={p.accent2} strokeWidth="2" />
            <path d="M498 533H518" stroke={p.gold0} strokeWidth="2" />
            <text
              x="508"
              y="562"
              textAnchor="middle"
              fontFamily="var(--font-mono), monospace"
              fontSize="7"
              fill={p.ink}
              letterSpacing="1"
            >
              SIDE A
            </text>
          </g>
          <path d="M480 520C492 510 506 508 516 514" fill="none" stroke={p.ink} strokeWidth="12" strokeLinecap="round" />
          <path d="M480 520C492 510 506 508 516 514" fill="none" stroke={p.bone0} strokeWidth="7" strokeLinecap="round" />
          <path d="M472 536C486 526 500 524 510 530" fill="none" stroke={p.ink} strokeWidth="12" strokeLinecap="round" />
          <path d="M472 536C486 526 500 524 510 530" fill="none" stroke={p.bone1} strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* TEXTURE */}
        {mode.texture === "halftone" && (
          <g>
            <rect x="60" y="560" width="520" height="220" fill={`url(#${id}-hatch)`} opacity="0.28" />
            <rect width="640" height="800" fill={`url(#${id}-halftone)`} opacity="0.18" />
          </g>
        )}
        {mode.texture === "scan" && <rect width="640" height="800" fill={`url(#${id}-scan)`} opacity="0.16" />}
      </g>
    </svg>
  );
}

export function MascotStoreMock({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative overflow-hidden border border-[#D9A441]/30 bg-[#171310]">
        <div className="nvx-dots pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="nvx-blink h-1.5 w-1.5 rounded-full bg-[#FFB020]" />
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#FFB020]">
              On air · NØVA en la tienda
            </span>
          </div>
          <div className="mt-4 flex items-end gap-2">
            <div className="relative shrink-0">
              <CalaveraArt
                variant="store"
                idPrefix="store-mock"
                background={false}
                className="h-[270px] w-auto"
              />
              <div className="absolute -right-2 top-10 max-w-[120px] border border-[#171310]/15 bg-[#FBF4E4] px-2.5 py-2 text-[0.58rem] leading-snug text-[#171310] shadow-sm">
                ¿Te ayudo a elegir?
              </div>
            </div>
            <div className="min-w-0 pb-5">
              <DialLogo markClassName="h-7 w-7" wordmarkClassName="text-[0.95rem] text-[#F3EAD8]" />
              <p className="mt-4 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-[#35E0F0]">
                NØVA / Calavera
              </p>
              <p className="ed-serif mt-1 text-[1.45rem] font-semibold leading-[0.92] text-[#F3EAD8]">
                La señal también
                <br />
                tiene cara.
              </p>
              <p className="mt-2 max-w-[170px] text-[0.62rem] leading-relaxed text-[#F3EAD8]/55">
                La mensajera, ahora en la sección de marca.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="border border-[#D9A441]/40 px-2 py-1 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-[#D9A441]">
                  Sin contraseñas
                </span>
                <span className="border border-[#D9A441]/40 px-2 py-1 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-[#D9A441]">
                  Hecho en Colombia
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
