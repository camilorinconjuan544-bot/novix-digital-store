import { clsx } from "clsx";
import { FoxMark } from "@/components/brand/FoxMark";

export function DialMark({ className }: { className?: string }) {
  return <FoxMark className={className} />;
}

export function DialLogo({
  className,
  markClassName,
  wordmarkClassName,
}: {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={clsx("inline-flex items-center gap-2.5", className)}>
      <DialMark className={clsx("h-10 w-10 shrink-0", markClassName)} />
      <span className={clsx("ed text-[1.35rem] font-extrabold leading-none tracking-[-0.04em]", wordmarkClassName)}>
        NØVIX
      </span>
    </span>
  );
}
