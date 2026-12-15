import { clsx } from "clsx";
import { ShinobiFoxIcon } from "@/components/brand/ShinobiFox";

type LogoVariant = "full" | "horizontal" | "compact" | "isotope" | "stacked" | "social";

/**
 * Símbolo: el zorro shinobi. La cabeza clara, la cinta y el tajo rosa
 * sostienen la marca desde 16 px hasta el header y el footer.
 */
export function Isotope({ className }: { className?: string }) {
  return <ShinobiFoxIcon className={className} />;
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("font-display uppercase leading-[0.8] tracking-[0.005em]", className)}>
      NØVIX
    </span>
  );
}

function Subtitle({ className }: { className?: string }) {
  return <span className={clsx("font-mono uppercase", className)}>DIGITAL STORE</span>;
}

export function Logo({
  variant = "horizontal",
  className,
  subtitle = true,
}: {
  variant?: LogoVariant;
  className?: string;
  subtitle?: boolean;
}) {
  if (variant === "isotope") {
    return <Isotope className={clsx("h-9 w-9", className)} />;
  }

  if (variant === "full" || variant === "social") {
    return (
      <span className={clsx("inline-flex flex-col items-start", className)}>
        <span className="inline-flex items-center gap-2.5">
          <Isotope className="h-[1.6em] w-[1.6em]" />
          <Wordmark className="text-[1.5em]" />
        </span>
        {subtitle && (
          <span className="mt-2 flex w-full items-center gap-2 opacity-50">
            <span className="h-px flex-1 bg-current" />
            <Subtitle className="text-[0.42em] tracking-[0.4em]" />
            <span className="h-px flex-1 bg-current" />
          </span>
        )}
      </span>
    );
  }

  if (variant === "stacked") {
    return (
      <span className={clsx("inline-flex flex-col items-center", className)}>
        <Isotope className="h-[1.4em] w-[1.4em]" />
        <Wordmark className="mt-3 text-[1.5em]" />
        {subtitle && <Subtitle className="mt-2 text-[0.3em] tracking-[0.5em] opacity-60" />}
      </span>
    );
  }

  if (variant === "compact") {
    return (
      <span className={clsx("inline-flex items-center gap-2", className)}>
        <Isotope className="h-[1.15em] w-[1.15em]" />
        <Wordmark className="text-[0.95em]" />
      </span>
    );
  }

  return (
    <span className={clsx("inline-flex items-center gap-2.5", className)}>
      <Isotope className="h-9 w-9 shrink-0" />
      <span className="inline-flex flex-col leading-none">
        <Wordmark className="text-[1.55rem]" />
        {subtitle && (
          <Subtitle className="mt-[0.3rem] text-[0.5rem] tracking-[0.4em] opacity-60" />
        )}
      </span>
    </span>
  );
}
