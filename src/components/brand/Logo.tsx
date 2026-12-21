import { clsx } from "clsx";
import { StickerIsotope, StickerLogo } from "@/components/brand/StickerLogo";

type LogoVariant = "full" | "horizontal" | "compact" | "isotope" | "stacked" | "social";

export function Isotope({ className }: { className?: string }) {
  return <StickerIsotope className={className} />;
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
        <StickerLogo className="h-24 w-[155px]" />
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
        <StickerLogo className="h-20 w-[129px]" />
        {subtitle && <Subtitle className="mt-3 text-[0.3em] tracking-[0.5em] opacity-60" />}
      </span>
    );
  }

  if (variant === "compact") {
    return <StickerLogo className={clsx("h-8 w-[52px]", className)} />;
  }

  return <StickerLogo className={clsx("h-12 w-[78px]", className)} />;
}
