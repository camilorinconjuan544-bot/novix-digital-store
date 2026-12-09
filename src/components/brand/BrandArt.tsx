import { resolveBrand, type Brand } from "@/lib/brands";

export type BrandArtStyle = "caratula" | "estuche" | "neon" | "ui";

function luminance(hex: string) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function isLight(hex: string) {
  return luminance(hex) > 0.72;
}

function Logo({
  brand,
  x,
  y,
  size,
  color,
}: {
  brand: Brand;
  x: number;
  y: number;
  size: number;
  color: string;
}) {
  if (brand.path) {
    return (
      <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}>
        <path d={brand.path} fill={color} />
      </g>
    );
  }

  const fontSize = Math.min(size * 0.8, (size * 3.1) / Math.max(brand.label.length, 3));

  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="Anton, Impact, sans-serif"
      fontSize={fontSize}
      fill={color}
    >
      {brand.label}
    </text>
  );
}

export function BrandArt({
  slug,
  name,
  accent,
  categorySlug,
  style = "neon",
}: {
  slug: string;
  name: string;
  accent: string;
  categorySlug?: string;
  style?: BrandArtStyle;
}) {
  const brand = resolveBrand(slug, name, accent);
  const id = `ba-${style}-${slug}`;
  const ink = isLight(brand.color) ? "#0B0910" : "#FFFFFF";
  const mark = isLight(brand.color) || luminance(brand.color) < 0.12 ? "#F5F3EE" : brand.color;
  const glow = luminance(brand.color) < 0.18 ? "#A9A4B8" : brand.color;
  const isApp = categorySlug === "digital";

  if (style === "caratula") {
    return (
      <svg viewBox="0 0 300 225" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.18" />
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.42" />
          </linearGradient>
          <radialGradient id={`${id}-light`} cx="0.28" cy="0.16" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="300" height="225" fill={brand.color} />
        <rect width="300" height="225" fill={`url(#${id}-light)`} />
        <rect width="300" height="225" fill={`url(#${id}-shade)`} />
        <rect x="10" y="10" width="280" height="205" fill="none" stroke="#fff" strokeOpacity="0.14" />
        <Logo brand={brand} x={150} y={104} size={92} color={ink} />
        <text x="20" y="203" fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="1.6" fill={ink} opacity="0.6">
          {brand.label.toUpperCase()}
        </text>
        <text x="280" y="203" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="1.6" fill={ink} opacity="0.4">
          NØVIX
        </text>
      </svg>
    );
  }

  if (style === "estuche") {
    return (
      <svg viewBox="0 0 300 225" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#181521" />
            <stop offset="1" stopColor="#0B0A10" />
          </linearGradient>
        </defs>
        <rect width="300" height="225" fill="#08070B" />
        <rect x="34" y="14" width="252" height="197" fill={`url(#${id}-face)`} stroke="#2A2733" />
        <rect x="14" y="14" width="20" height="197" fill={brand.color} />
        <text
          x="24"
          y="112"
          transform="rotate(-90 24 112)"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="8"
          letterSpacing="2"
          fill={ink}
          opacity="0.85"
        >
          {brand.label.toUpperCase()}
        </text>
        <Logo brand={brand} x={160} y={100} size={86} color={mark} />
        <line x1="52" y1="164" x2="268" y2="164" stroke="#2A2733" />
        <text x="52" y="184" fontFamily="ui-monospace, monospace" fontSize="7.5" letterSpacing="1.4" fill="#F5F3EE" opacity="0.4">
          ACTIVACIÓN DIGITAL
        </text>
        <text x="268" y="184" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="7.5" letterSpacing="1.4" fill="#F5F3EE" opacity="0.25">
          NØVIX
        </text>
      </svg>
    );
  }

  if (style === "neon") {
    return (
      <svg viewBox="0 0 300 225" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`${id}-glow`} cx="0.5" cy="0.42" r="0.62">
            <stop offset="0" stopColor={glow} stopOpacity="0.42" />
            <stop offset="1" stopColor={glow} stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-blur`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#08070C" stopOpacity="0" />
            <stop offset="1" stopColor="#08070C" stopOpacity="1" />
          </linearGradient>
        </defs>
        <rect width="300" height="225" fill="#08070C" />
        <rect width="300" height="225" fill={`url(#${id}-glow)`} />
        <g opacity="0.55" filter={`url(#${id}-blur)`}>
          <Logo brand={brand} x={150} y={96} size={104} color={glow} />
        </g>
        <Logo brand={brand} x={150} y={96} size={104} color="#FFFFFF" />
        <g opacity="0.18" transform="translate(0 214) scale(1 -0.42)">
          <Logo brand={brand} x={150} y={96} size={104} color={glow} />
        </g>
        <rect y="150" width="300" height="75" fill={`url(#${id}-fade)`} />
        <text x="20" y="205" fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="2.4" fill="#F5F3EE" opacity="0.35">
          {brand.label.toUpperCase()}
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 225" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-hero`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={brand.color} stopOpacity="0.55" />
          <stop offset="1" stopColor={brand.color} stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect width="300" height="225" fill="#0A0910" />
      <rect x="18" y="18" width="264" height="189" rx="10" fill="#0E0D14" stroke="#2A2733" />
      <line x1="18" y1="44" x2="282" y2="44" stroke="#2A2733" />
      <circle cx="32" cy="31" r="2.6" fill="#F5F3EE" opacity="0.22" />
      <circle cx="42" cy="31" r="2.6" fill="#F5F3EE" opacity="0.16" />
      <circle cx="52" cy="31" r="2.6" fill="#F5F3EE" opacity="0.12" />
      <Logo brand={brand} x={256} y={31} size={18} color={brand.color} />
      <text x="270" y="196" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="1.2" fill="#F5F3EE" opacity="0.25">
        {brand.label.toUpperCase()}
      </text>

      {isApp ? (
        <g>
          <rect x="32" y="58" width="150" height="30" rx="9" fill={brand.color} opacity="0.18" />
          <rect x="42" y="67" width="96" height="4" rx="2" fill="#F5F3EE" opacity="0.45" />
          <rect x="42" y="76" width="62" height="4" rx="2" fill="#F5F3EE" opacity="0.25" />
          <rect x="118" y="98" width="150" height="24" rx="8" fill="#F5F3EE" opacity="0.06" />
          <rect x="128" y="107" width="78" height="4" rx="2" fill="#F5F3EE" opacity="0.3" />
          <rect x="32" y="134" width="236" height="26" rx="13" fill="#F5F3EE" opacity="0.05" stroke="#2A2733" />
          <rect x="44" y="144" width="70" height="5" rx="2.5" fill="#F5F3EE" opacity="0.2" />
          <circle cx="252" cy="147" r="9" fill={brand.color} />
          <path d="M249 143l7 4-7 4z" fill="#0B0910" />
        </g>
      ) : (
        <g>
          <rect x="32" y="58" width="112" height="76" rx="6" fill={`url(#${id}-hero)`} />
          <circle cx="88" cy="96" r="15" fill="#08080B" opacity="0.55" />
          <path d="M84 89l12 7-12 7z" fill="#F5F3EE" />
          <rect x="154" y="58" width="114" height="35" rx="6" fill={brand.color} opacity="0.14" />
          <rect x="154" y="99" width="114" height="35" rx="6" fill={brand.color} opacity="0.1" />
          <rect x="32" y="146" width="86" height="5" rx="2.5" fill="#F5F3EE" opacity="0.28" />
          <rect x="32" y="158" width="52" height="5" rx="2.5" fill="#F5F3EE" opacity="0.16" />
          <rect x="32" y="176" width="236" height="18" rx="4" fill={brand.color} opacity="0.2" />
          <rect x="42" y="182" width="54" height="6" rx="3" fill="#F5F3EE" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}
