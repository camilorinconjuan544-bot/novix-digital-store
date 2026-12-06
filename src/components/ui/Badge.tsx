import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "acid" | "electric" | "neon" | "danger" | "muted";
  className?: string;
}) {
  const tones = {
    neutral: "border-bone/20 text-bone/75 bg-bone/[0.04]",
    acid: "border-acid/40 text-acid bg-acid/[0.07]",
    electric: "border-electric/40 text-electric bg-electric/[0.07]",
    neon: "border-neon/45 text-[#d7a4ff] bg-neon/10",
    danger: "border-red-500/40 text-red-300 bg-red-500/10",
    muted: "border-line text-bone/40 bg-transparent",
  } as const;

  return (
    <span
      className={clsx(
        "chamfer-sm inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.18em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
