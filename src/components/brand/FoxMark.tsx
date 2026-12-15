export function FoxMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="45" height="45" rx="11" fill="#1F3BE8" />
      <rect x="6" y="6" width="36" height="36" rx="8" fill="#EFEDE8" />

      <g stroke="#0B0B0B" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M11 34C7 35 6 40 10 42C13 43.5 16 41.5 15 38.5C17 39.5 19 37.5 18 35.5Z" fill="#EFEDE8" />
        <path d="M11 35C8.5 36 8 39.5 11 40.5" fill="none" stroke="#35E0F0" strokeWidth="2" />

        <path d="M15 18L12 8L21 14Z" fill="#EFEDE8" />
        <path d="M29 14L36 7L37 18Z" fill="#EFEDE8" />
        <path d="M15.5 17L13.5 11L19 14.5Z" fill="#FF2E8B" stroke="none" />
        <path d="M30 14.5L34.5 10L35 17Z" fill="#FF2E8B" stroke="none" />

        <circle cx="23" cy="23" r="9.5" fill="#EFEDE8" />
        <path d="M29.5 21L41 24L30.5 28Z" fill="#EFEDE8" />
        <path d="M39.5 23L42 24L39.5 25.5Z" fill="#0B0B0B" />
        <path d="M15 26L12 29L16.5 28.5Z" fill="#EFEDE8" />

        <circle cx="28" cy="21.5" r="2.6" fill="none" stroke="#FF2E8B" strokeWidth="1.8" />
        <path d="M26.2 23.3L29.8 19.7" stroke="#FF2E8B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17 22L19 22.5M16.5 24L18.5 24.5" stroke="#0B0B0B" strokeWidth="1" opacity="0.4" />
      </g>
    </svg>
  );
}
