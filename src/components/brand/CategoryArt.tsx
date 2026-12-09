/** Cambiar esta letra para ver otra propuesta en la portada. */
export const CATEGORY_ART_VARIANT: "e" | "g" | "h" = "h";

type Copy = { glyph: string; osd: string; tag: string; counter: string };

const COPY: Record<string, Copy> = {
  streaming: { glyph: "▶", osd: "PLAY ▶", tag: "CINE", counter: "SP 00:12:34" },
  musica: { glyph: "♪", osd: "TRACK 02", tag: "LIVE", counter: "SP 00:48:10" },
  anime: { glyph: "◉", osd: "EP 03 ▶", tag: "FUNCIÓN", counter: "SP 00:23:57" },
  digital: { glyph: "</>", osd: "READY", tag: "ACCESO", counter: "SP 00:00:01" },
};

const FALLBACK: Copy = COPY.digital;

function Crt({ slug, accent, copy }: { slug: string; accent: string; copy: Copy }) {
  const id = `crt-${slug}`;
  return (
    <g>
      <defs>
        <pattern id={`${id}-scan`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.6" fill={accent} opacity="0.22" />
        </pattern>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.18" />
          <stop offset="1" stopColor={accent} stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <rect x="26" y="24" width="208" height="132" rx="12" fill="#0E0C13" stroke={accent} strokeWidth="2.5" />
      <rect x="38" y="36" width="184" height="104" rx="26" fill={`url(#${id}-fill)`} />
      <rect x="38" y="36" width="184" height="104" rx="26" fill={`url(#${id}-scan)`} />
      <text
        x="140"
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
  );
}

function Ticket({ accent, copy }: { accent: string; copy: Copy }) {
  const bars: { x: number; w: number }[] = [];
  let x = 44;
  for (const w of [3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 4, 3, 1, 2]) {
    bars.push({ x, w });
    x += w + 2.4;
  }
  return (
    <g transform="rotate(-4 130 96)">
      <rect x="18" y="40" width="224" height="112" rx="6" fill="#F5F3EE" />
      <circle cx="18" cy="96" r="7" fill="#0B0910" />
      <circle cx="242" cy="96" r="7" fill="#0B0910" />
      <path d="M186 40v112" stroke="#0B0910" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="4 4" />
      <rect x="18" y="40" width="224" height="10" fill={accent} />
      <text x="44" y="106" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="28" fontWeight="800" fill="#08080B">
        {copy.tag}
      </text>
      <text
        x="34"
        y="86"
        fontFamily="ui-monospace, monospace"
        fontSize="8"
        letterSpacing="1.6"
        fill="#08080B"
        opacity="0.65"
      >
        ACCESO · NØVIX
      </text>
      {bars.map((bar, index) => (
        <rect key={index} x={bar.x} y="126" width={bar.w} height="16" fill="#08080B" />
      ))}
      <rect x="196" y="52" width="10" height="34" fill={accent} />
      <text
        x="196"
        y="120"
        fontFamily="ui-monospace, monospace"
        fontSize="8"
        fill="#08080B"
        opacity="0.6"
        transform="rotate(-90 196 120)"
      >
        A-01
      </text>
      <circle cx="212" cy="132" r="9" fill={accent} />
    </g>
  );
}

function Cube({ accent, copy }: { accent: string; copy: Copy }) {
  return (
    <g>
      <defs>
        <radialGradient id={`cube-${accent.replace("#", "")}`}>
          <stop offset="0" stopColor={accent} stopOpacity="0.35" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="130" cy="156" rx="74" ry="16" fill={`url(#cube-${accent.replace("#", "")})`} />
      <g stroke={accent} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M130 40l66 34-66 34-66-34z" fill={accent} fillOpacity="0.9" />
        <path d="M64 74v42l66 34V108z" fill={accent} fillOpacity="0.28" />
        <path d="M196 74v42l-66 34V108z" fill={accent} fillOpacity="0.14" />
      </g>
      <text
        x="130"
        y="86"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="26"
        fontWeight="800"
        fill="#08080B"
      >
        {copy.glyph}
      </text>
      <path d="M104 132l26 13 26-13" fill="none" stroke={accent} strokeOpacity="0.6" strokeWidth="1.6" />
    </g>
  );
}

export type CategoryArtVariant = "e" | "g" | "h";

export function CategoryArt({
  slug,
  accent,
  variant = CATEGORY_ART_VARIANT,
}: {
  slug: string;
  accent: string;
  variant?: CategoryArtVariant;
}) {
  const copy = COPY[slug] ?? FALLBACK;
  return (
    <svg
      viewBox="0 0 260 190"
      className="block h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="260" height="190" fill="#0A0810" />
      <g transform="translate(130 95) scale(0.93) translate(-130 -95)">
        {variant === "e" && <Crt slug={slug} accent={accent} copy={copy} />}
        {variant === "g" && <Ticket accent={accent} copy={copy} />}
        {variant === "h" && <Cube accent={accent} copy={copy} />}
      </g>
    </svg>
  );
}
