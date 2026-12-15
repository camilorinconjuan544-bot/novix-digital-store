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
    neutral: "border-line text-bone/75 bg-surface",
    acid: "border-acid bg-acid text-bone",
    electric: "border-electric bg-electric text-white",
    neon: "border-neon bg-neon text-bone",
    danger: "border-red-500 bg-red-500 text-white",
    muted: "border-line text-muted bg-transparent",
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
