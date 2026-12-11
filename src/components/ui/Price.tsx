import { clsx } from "clsx";
import { formatMoneyShort } from "@/lib/money";

export function Price({
  cents,
  compareAt,
  verified,
  size = "md",
  className,
}: {
  cents: number;
  compareAt?: number | null;
  verified?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-[2.6rem] leading-none",
  } as const;

  return (
    <div className={clsx("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span className="font-mono text-[0.7em] text-bone/45">$</span>
      <span className={clsx("font-mono font-bold tracking-tight text-acid", sizes[size])}>
        {formatMoneyShort(cents)}
      </span>
      <span className="font-mono text-[0.6em] uppercase tracking-widest text-bone/40">COP</span>
      {!verified && (
        <span
          className="chamfer-sm border border-bone/20 px-1.5 py-0.5 font-mono text-[0.5em] uppercase tracking-[0.18em] text-bone/55"
          title="Precio de referencia: se confirma al momento de la compra"
        >
          Ref.
        </span>
      )}
      {compareAt && compareAt > cents && (
        <span className="font-mono text-[0.62em] text-bone/35 line-through">
          ${formatMoneyShort(compareAt)}
        </span>
      )}
    </div>
  );
}
