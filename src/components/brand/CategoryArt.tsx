type Copy = { glyph: string; osd: string; counter: string };

const COPY: Record<string, Copy> = {
  streaming: { glyph: "▶", osd: "PLAY ▶", counter: "SP 00:12:34" },
  musica: { glyph: "♪", osd: "TRACK 02", counter: "SP 00:48:10" },
  anime: { glyph: "◉", osd: "EP 03 ▶", counter: "SP 00:23:57" },
  digital: { glyph: "</>", osd: "READY", counter: "SP 00:00:01" },
};

export function CategoryArt({ slug, accent }: { slug: string; accent: string }) {
  const copy = COPY[slug] ?? COPY.digital;
  const id = `crt-${slug}`;

  return (
    <svg
      viewBox="0 0 260 190"
      className="block h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={`${id}-scan`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.6" fill={accent} opacity="0.22" />
        </pattern>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.18" />
          <stop offset="1" stopColor={accent} stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <rect width="260" height="190" fill="#0A0810" />

      <g transform="translate(130 95) scale(0.93) translate(-130 -95)">
        <rect x="26" y="24" width="208" height="132" rx="12" fill="#0E0C13" stroke={accent} strokeWidth="2.5" />
        <rect x="38" y="36" width="184" height="104" rx="26" fill={`url(#${id}-fill)`} />
        <rect x="38" y="36" width="184" height="104" rx="26" fill={`url(#${id}-scan)`} />
        <text
          x="130"
          y="96"
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="46"
          fontWeight="800"
          fill={accent}
        >
          {copy.glyph}
        </text>
        <rect x="38" y="118" width="184" height="3" fill={accent} opacity="0.35" />
        <text
          x="46"
          y="134"
          fontFamily="ui-monospace, monospace"
          fontSize="9"
          letterSpacing="1.4"
          fill={accent}
          opacity="0.9"
        >
          {copy.osd}
        </text>
        <text
          x="214"
          y="48"
          textAnchor="end"
          fontFamily="ui-monospace, monospace"
          fontSize="8"
          fill="#F5F3EE"
          opacity="0.5"
        >
          {copy.counter}
        </text>
        <rect x="96" y="156" width="68" height="6" rx="3" fill={accent} opacity="0.35" />
        <rect x="112" y="162" width="36" height="10" rx="3" fill={accent} opacity="0.5" />
      </g>
    </svg>
  );
}
