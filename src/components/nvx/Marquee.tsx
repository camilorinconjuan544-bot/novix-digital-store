export function Marquee({
  items,
  reverse = false,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const row = [...items, ...items];

  return (
    <div
      className={`nvx-marquee overflow-hidden border-y border-[#171412]/15 bg-[#171412] py-3 text-[#F4EFE6] ${
        reverse ? "nvx-marquee-reverse" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <div className="nvx-marquee-track flex w-max items-center gap-8">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 font-display text-[0.9rem] uppercase tracking-[0.18em]"
          >
            {item}
            <span className="text-[#B7FF00]">Ø</span>
          </span>
        ))}
      </div>
    </div>
  );
}
