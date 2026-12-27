import { clsx } from "clsx";

export function CrownMascot({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 240 260"
      className={clsx("block", className)}
      role="img"
      aria-label={label ?? "NØVA, personaje de NØVIX"}
    >
      <defs>
        <linearGradient id="nova-purple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#4c1d95" />
        </linearGradient>
        <filter id="nova-rough" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.07" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
        </filter>
      </defs>

      <g filter="url(#nova-rough)" stroke="#070709" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M48 92 38 34 76 58 104 16 132 58 170 34 160 92Z"
          fill="url(#nova-purple)"
        />
        <path d="M50 92h108" fill="none" />
        <path d="M58 84h92" stroke="#e8e6ea" strokeWidth="3" opacity="0.7" />

        <path
          d="M58 96h92v62c0 16-13 29-29 29H87c-16 0-29-13-29-29Z"
          fill="#101014"
        />
        <path d="M80 126c6-7 15-7 21 0M123 126c6-7 15-7 21 0" fill="none" stroke="#e8e6ea" />
        <path d="M97 150c9 8 22 8 31 0" fill="none" stroke="#e8e6ea" />

        <path d="M62 116 34 142M162 116l28 26" fill="none" stroke="#7c3aed" />
        <path d="M34 142c-5 5-5 12 0 17s12 5 17 0" fill="#7c3aed" />
        <path d="M190 142c5 5 5 12 0 17s-12 5-17 0" fill="#7c3aed" />

        <path d="M88 187v28M136 187v28" fill="none" stroke="#7c3aed" />
        <path d="M72 220c0-8 7-14 16-14h14v14Z" fill="#e8e6ea" />
        <path d="M122 220c0-8 7-14 16-14h14v14Z" fill="#e8e6ea" />

        <path d="M36 42 24 24M188 42l12-18" fill="none" stroke="#a78bfa" strokeWidth="3" />
        <path d="M18 214c-10-10-10-24 0-34M206 214c10-10 10-24 0-34" fill="none" stroke="#a78bfa" strokeWidth="3" opacity="0.7" />
      </g>
    </svg>
  );
}
