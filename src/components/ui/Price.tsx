import { clsx } from "clsx";
import { formatMoneyShort } from "@/lib/money";

export function Price({
  cents,
  compareAt,
  verified,
  size = "md",
  dark = false,
  className,
}: {
  cents: number;
  compareAt?: number | null;
  verified?: boolean;
  size?: "sm" | "md" | "lg";
  dark?: boolean;
  className?: string;
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-[2.6rem] leading-none",
  } as const;

  return (
    <div className={clsx("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span className={clsx("font-mono text-[0.7em]", dark ? "text-void/45" : "text-bone/45")}>$</span>
      <span className={clsx("font-mono font-bold tracking-tight text-acid", sizes[size])}>
        {formatMoneyShort(cents)}
      </span>
      <span className={clsx("font-mono text-[0.6em] uppercase tracking-widest", dark ? "text-void/40" : "text-bone/40")}>COP</span>
      {!verified && (
        <span
          className={clsx(
            "chamfer-sm border px-1.5 py-0.5 font-mono text-[0.5em] uppercase tracking-[0.18em]",
            dark ? "border-void/20 text-void/55" : "border-bone/20 text-bone/55",
          )}
          title="Precio de referencia: se confirma al momento de la compra"
        >
          Ref.
        </span>
      )}
      {compareAt && compareAt > cents && (
        <span className={clsx("font-mono text-[0.62em] line-through", dark ? "text-void/35" : "text-bone/35")}>
          ${formatMoneyShort(compareAt)}
        </span>
      )}
    </div>
  );
}
