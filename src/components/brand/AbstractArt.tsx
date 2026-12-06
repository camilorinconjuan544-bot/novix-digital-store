import { clsx } from "clsx";

type Motif =
  | "grid"
  | "stream"
  | "scan"
  | "orb"
  | "prism"
  | "signal"
  | "tower"
  | "wave"
  | "ink"
  | "circuit"
  | "stack"
  | "trio"
  | "burst";

function MotifLayer({ motif, accent }: { motif: string; accent: string }) {
  switch (motif as Motif) {
    case "stream":
      return (
        <g>
          <rect x={34} y={34} width={212} height={128} rx={8} fill="none" stroke={accent} strokeOpacity={0.55} strokeWidth={2} />
          <path d="M120 74v50l44-25Z" fill={accent} opacity={0.85} />
          <path d="M34 146h212" stroke={accent} strokeOpacity={0.35} />
          <path d="M52 176h60M126 176h40M180 176h46" stroke={accent} strokeWidth={3} opacity={0.4} />
        </g>
      );
    case "grid":
      return (
        <g>
          {Array.from({ length: 9 }).map((_, index) => {
            const x = 40 + (index % 3) * 58;
            const y = 34 + Math.floor(index / 3) * 58;
            const active = index === 4;
            return (
              <rect
                key={index}
                x={x}
                y={y}
                width={44}
                height={44}
                rx={6}
                fill={active ? accent : "none"}
                fillOpacity={active ? 0.85 : 0}
                stroke={accent}
                strokeOpacity={active ? 1 : 0.35}
                strokeWidth={1.5}
              />
            );
          })}
        </g>
      );
    case "scan":
      return (
        <g stroke={accent}>
          {Array.from({ length: 13 }).map((_, index) => (
            <line
              key={index}
              x1={30}
              x2={30 + 40 + ((index * 37) % 120)}
              y1={30 + index * 15}
              y2={30 + index * 15}
              strokeOpacity={index === 6 ? 0.95 : 0.28}
              strokeWidth={index === 6 ? 3 : 1.4}
            />
          ))}
          <rect x={30} y={120} width={210} height={2} fill={accent} opacity={0.9} />
        </g>
      );
    case "orb":
      return (
        <g>
          <circle cx={140} cy={116} r={78} fill={accent} opacity={0.12} />
          <circle cx={140} cy={116} r={56} fill="none" stroke={accent} strokeOpacity={0.7} strokeWidth={1.6} />
          <circle cx={140} cy={116} r={34} fill="none" stroke={accent} strokeOpacity={0.45} strokeWidth={1.2} />
          <circle cx={140} cy={116} r={14} fill={accent} opacity={0.9} />
        </g>
      );
    case "prism":
      return (
        <g>
          <path d="M120 32 214 176H26Z" fill={accent} opacity={0.16} stroke={accent} strokeOpacity={0.6} />
          <path d="M168 48 250 176H86Z" fill={accent} opacity={0.1} stroke={accent} strokeOpacity={0.35} />
          <path d="M120 32 214 176" stroke={accent} strokeWidth={2} />
        </g>
      );
    case "signal":
      return (
        <g fill="none" stroke={accent}>
          <path d="M20 130c26 0 26-64 52-64s26 64 52 64 26-64 52-64 26 64 52 64" strokeWidth={2.4} opacity={0.9} />
          <path d="M20 154c26 0 26-64 52-64s26 64 52 64 26-64 52-64 26 64 52 64" strokeWidth={1.2} opacity={0.35} />
          <path d="M20 106c26 0 26-64 52-64s26 64 52 64 26-64 52-64 26 64 52 64" strokeWidth={1.2} opacity={0.25} />
        </g>
      );
    case "tower":
      return (
        <g>
          {[42, 74, 108, 66, 132, 88].map((height, index) => (
            <rect
              key={index}
              x={26 + index * 38}
              y={176 - height}
              width={22}
              height={height}
              fill={accent}
              opacity={0.25 + index * 0.1}
            />
          ))}
        </g>
      );
    case "wave":
      return (
        <g fill="none" stroke={accent}>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <path
              key={index}
              d={`M-10 ${60 + index * 22}c40 0 40 -34 80 -34s40 34 80 34 40 -34 80 34`}
              strokeWidth={index === 2 ? 2.6 : 1.2}
              opacity={index === 2 ? 0.95 : 0.28}
            />
          ))}
        </g>
      );
    case "ink":
      return (
        <g>
          <path
            d="M36 150c22-64 62-92 92-76 30 16 6 52 32 62 26 10 50-22 72-6 20 14 6 40-24 44-46 6-96 4-142 2-14-1-22-14-30-26Z"
            fill={accent}
            opacity={0.22}
          />
          <path
            d="M44 96c26-18 46-40 74-38 20 2 18 22 38 24 18 2 32-16 50-8"
            fill="none"
            stroke={accent}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.9}
          />
          <circle cx={196} cy={62} r={4} fill={accent} />
          <circle cx={70} cy={70} r={2.5} fill={accent} opacity={0.7} />
        </g>
      );
    case "circuit":
      return (
        <g fill="none" stroke={accent}>
          <path d="M20 40h60v50h60v-70h70M20 140h40v-40h90v60h60" strokeWidth={1.6} opacity={0.55} />
          <g fill={accent} stroke="none">
            <circle cx={80} cy={40} r={4} />
            <circle cx={140} cy={90} r={4} />
            <circle cx={210} cy={20} r={4} />
            <circle cx={60} cy={140} r={4} />
            <circle cx={150} cy={160} r={4} />
            <circle cx={210} cy={160} r={4} />
          </g>
        </g>
      );
    case "stack":
      return (
        <g>
          {[0, 1, 2].map((index) => (
            <rect
              key={index}
              x={44 + index * 26}
              y={44 + index * 30}
              width={160}
              height={54}
              rx={8}
              fill={index === 2 ? accent : "#0B0910"}
              fillOpacity={index === 2 ? 0.18 : 0.9}
              stroke={accent}
              strokeOpacity={index === 2 ? 0.9 : 0.45}
            />
          ))}
        </g>
      );
    case "trio":
      return (
        <g>
          <circle cx={86} cy={112} r={44} fill={accent} opacity={0.18} stroke={accent} strokeOpacity={0.7} />
          <circle cx={150} cy={88} r={44} fill={accent} opacity={0.14} stroke={accent} strokeOpacity={0.55} />
          <circle cx={200} cy={128} r={44} fill={accent} opacity={0.1} stroke={accent} strokeOpacity={0.4} />
        </g>
      );
    case "burst":
      return (
        <g stroke={accent}>
          {Array.from({ length: 18 }).map((_, index) => {
            const angle = (index / 18) * Math.PI * 2;
            const x1 = 140 + Math.cos(angle) * 46;
            const y1 = 110 + Math.sin(angle) * 46;
            const x2 = 140 + Math.cos(angle) * (index % 2 === 0 ? 96 : 74);
            const y2 = 110 + Math.sin(angle) * (index % 2 === 0 ? 96 : 74);
            return (
              <line
                key={index}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={index % 2 === 0 ? 2.4 : 1.2}
                opacity={index % 2 === 0 ? 0.8 : 0.35}
              />
            );
          })}
          <circle cx={140} cy={110} r={34} fill={accent} opacity={0.2} />
        </g>
      );
    default:
      return null;
  }
}

export function AbstractArt({
  motif = "orb",
  accent = "#A020F0",
  label,
  className,
  dense = false,
}: {
  motif?: string;
  accent?: string;
  label?: string;
  className?: string;
  dense?: boolean;
}) {
  const id = `art-${motif}-${accent.replace("#", "")}`;
  return (
    <svg
      viewBox="0 0 280 220"
      className={clsx("block h-full w-full", className)}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor={accent} stopOpacity="0.4" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0v22" fill="none" stroke="#F5F3EE" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="280" height="220" fill="#0A0810" />
      <rect width="280" height="220" fill={`url(#${id}-grid)`} />
      <rect width="280" height="220" fill={`url(#${id}-glow)`} />
      <g opacity={dense ? 0.9 : 1}>
        <MotifLayer motif={motif} accent={accent} />
      </g>
      {label && (
        <text
          x="264"
          y="206"
          textAnchor="end"
          fontFamily="Anton, sans-serif"
          fontSize={Math.min(46, Math.floor(430 / Math.max(label.length, 1)))}
          fill="none"
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="1"
          letterSpacing="1"
        >
          {label.toUpperCase()}
        </text>
      )}
      <g stroke="#F5F3EE" strokeOpacity="0.22" fill="none">
        <path d="M10 10h12M10 10v12" />
        <path d="M270 10h-12M270 10v12" />
      </g>
    </svg>
  );
}
