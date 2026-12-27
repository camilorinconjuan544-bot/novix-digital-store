import { clsx } from "clsx";
import { GraffitiLogo } from "@/components/brand/GraffitiLogo";

type LogoVariant = "full" | "horizontal" | "compact" | "isotope" | "stacked" | "social";

export function Isotope({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return <GraffitiLogo variant="mark" className={clsx("h-9 w-9", className)} tone={tone} />;
}

export function Wordmark({ className }: { className?: string }) {
  return <GraffitiLogo variant="compact" className={clsx("h-8 w-[140px]", className)} />;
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

  if (variant === "compact") {
    return <GraffitiLogo variant="compact" className={clsx("h-8 w-[142px]", className)} tone={tone} />;
  }

  if (variant === "stacked") {
    return (
      <GraffitiLogo
        variant="stacked"
        className={clsx("h-28 w-28", className)}
        tone={tone}
      />
    );
  }

  if (variant === "full" || variant === "social") {
    return (
      <GraffitiLogo
        variant="full"
        className={clsx("h-auto w-[250px]", className)}
        tone={tone}
      />
    );
  }

  return (
    <GraffitiLogo
      variant={subtitle ? "full" : "compact"}
      className={clsx(subtitle ? "h-11 w-[190px] sm:h-12 sm:w-[215px]" : "h-9 w-[150px]", className)}
      tone={tone}
    />
  );
}
