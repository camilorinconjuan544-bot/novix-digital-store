import { clsx } from "clsx";

type LogoVariant = "full" | "horizontal" | "compact" | "isotope" | "stacked" | "social";

/**
 * Símbolo: la N dentro de un marco redondeado. Un solo trazo de 5 sobre una
 * retícula de 48 para que se lea igual a 16px que a 200px.
 */
export function Isotope({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="40" height="40" rx="13" />
      <path d="M17 32V16l14 16V16" />
    </svg>
  );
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
