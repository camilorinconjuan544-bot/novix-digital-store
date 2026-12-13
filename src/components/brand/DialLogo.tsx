import { clsx } from "clsx";

export function DialMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="45" height="45" rx="11" fill="#2440D8" />
      <rect x="6.5" y="6.5" width="35" height="35" rx="7" fill="#FBF4E4" />
      <path
        d="M13 31 A13 13 0 0 1 35 31"
        fill="none"
        stroke="#171310"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {Array.from({ length: 7 }).map((_, index) => (
        <line
          key={index}
          x1="24"
          y1="13.5"
          x2="24"
          y2="16.5"
          transform={`rotate(${-150 + index * 30} 24 31)`}
          stroke="#171310"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      ))}
      <line x1="24" y1="31" x2="33" y2="18" stroke="#C8552F" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="31" r="2.1" fill="#2440D8" />
      <path
        d="M19 43V36l10 7V36"
        fill="none"
        stroke="#171310"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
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
