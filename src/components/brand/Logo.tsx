import { clsx } from "clsx";
import { WordmarkIsotope, WordmarkLogo } from "@/components/brand/WordmarkLogo";
import { SLOGAN } from "@/lib/constants";

type LogoVariant = "full" | "horizontal" | "compact" | "isotope" | "stacked" | "social";

export function Isotope({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return <WordmarkIsotope className={className} tone={tone} />;
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("font-display uppercase leading-[0.8] tracking-[0.005em]", className)}>
      NØVIX
    </span>
  );
}

function Subtitle({ className, text = "DIGITAL STORE" }: { className?: string; text?: string }) {
  return <span className={clsx("font-mono uppercase", className)}>{text}</span>;
}

export function Logo({
  variant = "horizontal",
  className,
  subtitle = true,
  tone = "dark",
}: {
  variant?: LogoVariant;
  className?: string;
  subtitle?: boolean;
  tone?: "dark" | "light";
}) {
  if (variant === "isotope") {
    return <Isotope className={clsx("h-9 w-9", className)} tone={tone} />;
  }

  if (variant === "full" || variant === "social") {
    return (
      <span className={clsx("inline-flex flex-col items-start", className)}>
        <WordmarkLogo className="h-14 w-[221px]" tone={tone} />
        {subtitle && (
          <Subtitle
            text={SLOGAN}
            className="mt-2 text-[0.42em] tracking-[0.24em] opacity-55"
          />
        )}
      </span>
    );
  }

  if (variant === "stacked") {
    return (
      <span className={clsx("inline-flex flex-col items-center", className)}>
        <WordmarkLogo className="h-12 w-[200px]" tone={tone} />
        {subtitle && (
          <Subtitle text={SLOGAN} className="mt-3 text-[0.3em] tracking-[0.24em] opacity-55" />
        )}
      </span>
    );
  }

  if (variant === "compact") {
    return <WordmarkLogo className={clsx("h-7 w-[110px]", className)} tone={tone} />;
  }

  return <WordmarkLogo className={clsx("h-9 w-[142px] sm:h-10 sm:w-[158px]", className)} tone={tone} />;
}
