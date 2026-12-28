import { clsx } from "clsx";

export type MascotVariant = "crown" | "sticker";

const LABELS: Record<MascotVariant, string> = {
  crown: "Corona clásica",
  sticker: "Sticker NØVA",
};

export function MascotProposals({
  variant,
  className,
}: {
  variant: MascotVariant;
  className?: string;
}) {
  const id = `mascot-${variant}`;
  return (
    <svg
      viewBox="0 0 240 260"
      className={clsx("block", className)}
      role="img"
      aria-label={`${LABELS[variant]}, mascota NØVA`}
    >
      <defs>
        <linearGradient id={`${id}-purple`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="0.45" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#4c1d95" />
        </linearGradient>
      </defs>

      {variant === "crown" && (
        <g stroke="#070709" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M48 92 38 34 76 58 104 16 132 58 170 34 160 92Z" fill={`url(#${id}-purple)`} />
          <path d="M50 92h108" fill="none" />
          <path d="M58 84h92" stroke="#e8e6ea" strokeWidth="3" opacity="0.7" />
          <path d="M58 96h92v62c0 16-13 29-29 29H87c-16 0-29-13-29-29Z" fill="#101014" stroke="#a78bfa" strokeWidth="4" />
          <path d="M80 126c6-7 15-7 21 0M123 126c6-7 15-7 21 0" fill="none" stroke="#e8e6ea" />
          <path d="M97 150c9 8 22 8 31 0" fill="none" stroke="#e8e6ea" />
          <path d="M62 116 34 142M162 116l28 26" fill="none" stroke="#7c3aed" />
          <path d="M34 142c-5 5-5 12 0 17s12 5 17 0" fill="#7c3aed" />
          <path d="M190 142c5 5 5 12 0 17s-12 5-17 0" fill="#7c3aed" />
          <path d="M88 187v28M136 187v28" fill="none" stroke="#7c3aed" />
          <path d="M72 220c0-8 7-14 16-14h14v14Z" fill="#e8e6ea" />
          <path d="M122 220c0-8 7-14 16-14h14v14Z" fill="#e8e6ea" />
          <path d="M36 42 24 24M188 42l12-18" fill="none" stroke="#a78bfa" strokeWidth="3" />
        </g>
      )}

      {variant === "sticker" && (
        <g stroke="#070709" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M48 92Q40 34 120 28Q200 34 192 92L192 166Q192 222 120 228Q48 222 48 166Z"
            fill={`url(#${id}-purple)`}
            stroke="#e8e6ea"
            strokeWidth="10"
          />
          <path d="M58 84 46 34 78 56 104 18 130 56 162 34 150 84Z" fill="#a78bfa" />
          <path d="M58 84h84" stroke="#e8e6ea" strokeWidth="3" opacity="0.8" />
          <path d="M78 124c7-8 17-8 24 0M126 124c7-8 17-8 24 0" fill="none" stroke="#e8e6ea" strokeWidth="6" />
          <path d="M95 152c10 9 24 9 34 0" fill="none" stroke="#e8e6ea" strokeWidth="6" />
          <path d="M54 188c-8 8-8 20 0 28" fill="none" stroke="#e8e6ea" strokeWidth="8" opacity="0.9" />
          <path d="M184 206 206 228 184 228Z" fill="#e8e6ea" />
          <path d="M186 208 196 218" stroke="#9c9aa6" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

export const MASCOT_PROPOSALS: { variant: MascotVariant; name: string; note: string }[] = [
  {
    variant: "crown",
    name: "01 / Corona clásica",
    note: "La NØVA principal: corona, sonrisa y guantes. Es la más amable y reconocible.",
  },
  {
    variant: "sticker",
    name: "02 / Sticker NØVA",
    note: "La versión calcomanía, con borde crema y esquina despegada. Queda como mascota secundaria; el isotipo de corona es el favicon e icono de app.",
  },
];
