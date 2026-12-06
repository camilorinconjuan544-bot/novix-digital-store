import { clsx } from "clsx";

type LogoVariant = "full" | "horizontal" | "compact" | "isotope" | "stacked" | "social";

const WORDMARK_PATH = [
  // N
  "M0 105V19L14 5H58L58 71L58 5H76V105H58L18 39V105Z",
  // Ø
  "M116 5H140A30 30 0 0 1 170 35V75A30 30 0 0 1 140 105H116A30 30 0 0 1 86 75V35A30 30 0 0 1 116 5ZM116 25A10 10 0 0 0 106 35V75A10 10 0 0 0 116 85H140A10 10 0 0 0 150 75V35A10 10 0 0 0 140 25Z",
  "M166.14 5.54 177.46 16.86 89.86 104.46 78.54 93.14Z",
  // V
  "M180 5H200L217 68 234 5H254L226 105H208Z",
  // I
  "M264 20 279 5H292V105H264Z",
  // X
  "M302 5H322L380 105H360Z",
  "M360 5H380L322 105H302Z",
].join(" ");

export function Isotope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M46 8h28a38 38 0 0 1 38 38v28a38 38 0 0 1-38 38H46A38 38 0 0 1 8 74V46A38 38 0 0 1 46 8Zm0 22a16 16 0 0 0-16 16v28a16 16 0 0 0 16 16h28a16 16 0 0 0 16-16V46a16 16 0 0 0-16-16Z"
      />
      <path d="M75.3 3.6 88.6 16.9 44.7 60.8 31.4 47.5Z" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 110" className={className} aria-hidden="true" role="presentation">
      <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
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
        <Wordmark className="h-auto w-full" />
        {subtitle && (
          <span className="mt-1 flex w-full items-center gap-2">
            <span className="h-px flex-1 bg-bone/25" />
            <span className="font-mono text-[0.55em] tracking-[0.42em] text-bone/70">
              DIGITAL STORE
            </span>
            <span className="h-px flex-1 bg-bone/25" />
          </span>
        )}
      </span>
    );
  }

  if (variant === "stacked") {
    return (
      <span className={clsx("inline-flex flex-col items-center", className)}>
        <Isotope className="h-[0.9em] w-[0.9em] text-neon" />
        <Wordmark className="mt-2 h-auto w-full" />
        {subtitle && (
          <span className="mt-1 font-mono text-[0.3em] tracking-[0.5em] text-bone/60">
            DIGITAL STORE
          </span>
        )}
      </span>
    );
  }

  if (variant === "compact") {
    return (
      <span className={clsx("inline-flex items-center gap-2", className)}>
        <Isotope className="h-[1.1em] w-[1.1em] text-bone" />
        <Wordmark className="h-[0.62em] w-auto" />
      </span>
    );
  }

  return (
    <span className={clsx("inline-flex items-center gap-2.5", className)}>
      <Isotope className="h-9 w-9 shrink-0 text-bone" />
      <span className="inline-flex flex-col leading-none">
        <Wordmark className="h-[1.05rem] w-auto" />
        {subtitle && (
          <span className="mt-1 font-mono text-[0.5rem] tracking-[0.34em] text-bone/55">
            DIGITAL STORE
          </span>
        )}
      </span>
    </span>
  );
}
