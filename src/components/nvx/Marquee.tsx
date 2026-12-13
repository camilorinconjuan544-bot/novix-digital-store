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
      className={`nvx-marquee overflow-hidden border-y border-[#171310]/15 bg-[#171310] py-3 text-[#F3EAD8] ${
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
            <span className="text-[#F2C14E]">Ø</span>
          </span>
        ))}
      </div>
    </div>
  );
}
