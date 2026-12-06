import { clsx } from "clsx";

export function Marquee({
  items,
  className,
  separator = "//",
  speed = "normal",
  accent = false,
}: {
  items: string[];
  className?: string;
  separator?: string;
  speed?: "normal" | "slow";
  accent?: boolean;
}) {
  const content = (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center gap-6 whitespace-nowrap">
          <span>{item}</span>
          <span className={accent ? "text-void/50" : "text-acid/70"}>{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={clsx("relative overflow-hidden py-3", className)}>
      <div className={clsx("flex w-max", speed === "slow" ? "marquee-track-slow" : "marquee-track")}>
        {content}
        {content}
        {content}
        {content}
      </div>
    </div>
  );
}
