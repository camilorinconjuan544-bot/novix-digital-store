import { clsx } from "clsx";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
  size = "md",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center")}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-acid" />
          <span className="eyebrow text-acid">{eyebrow}</span>
          <span className="h-px w-10 bg-line" />
        </div>
        <h2
          className={clsx(
            "display text-bone",
            size === "lg"
              ? "text-[clamp(2.4rem,6vw,4.6rem)]"
              : "text-[clamp(2rem,4.4vw,3.4rem)]",
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone/60 md:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
