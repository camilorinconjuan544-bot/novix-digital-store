import { resolveBrand } from "@/lib/brands";
import { formatMoneyShort } from "@/lib/money";
import type { ComboView } from "@/lib/types";

export type ComboArtStyle = "caja" | "recibo" | "orbita" | "marcador";

function cut(value: string, max: number) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function BrandGlyph({
  product,
  x,
  y,
  size,
  color = "#FFFFFF",
}: {
  product: ComboView["products"][number];
  x: number;
  y: number;
  size: number;
  color?: string;
}) {
  const brand = resolveBrand(product.slug, product.name, product.accent);

  if (brand.path) {
    return (
      <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}>
        <path d={brand.path} fill={color} />
      </g>
    );
  }

  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="Anton, Impact, sans-serif"
      fontSize={size * 0.42}
      fill={color}
    >
      {cut(brand.label, 9)}
    </text>
  );
}

export function ComboArt({ combo, style = "caja" }: { combo: ComboView; style?: ComboArtStyle }) {
  const id = `ca-${style}-${combo.slug}`;
  const products = combo.products.slice(0, 3);
  const accent = combo.accent;

  if (style === "caja") {
    return (
      <svg viewBox="0 0 400 300" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`${id}-glow`} cx="0.5" cy="0.45" r="0.6">
            <stop offset="0" stopColor={accent} stopOpacity="0.45" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1A1724" />
            <stop offset="1" stopColor="#0E0C15" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="#08070C" />
        <rect width="400" height="300" fill={`url(#${id}-glow)`} />
        <ellipse cx="205" cy="248" rx="120" ry="16" fill="#000" opacity="0.55" />

        <polygon points="130,120 175,85 325,85 280,120" fill="#221E30" />
        <polygon points="280,120 325,85 325,195 280,230" fill="#141020" />
        <polygon points="130,120 280,120 280,230 130,230" fill={`url(#${id}-front)`} stroke="#2E2A3C" />

        <rect x="130" y="120" width="150" height="9" fill={accent} opacity="0.75" />
        <line x1="130" y1="156" x2="280" y2="156" stroke="#2E2A3C" strokeDasharray="4 5" />

        {products.map((product, index) => (
          <g key={product.slug}>
            <rect
              x={152 + index * 46}
              y={172}
              width="38"
              height="38"
              fill={product.accent}
              opacity="0.16"
              stroke={product.accent}
              strokeOpacity="0.5"
            />
            <BrandGlyph product={product} x={171 + index * 46} y={191} size={20} />
          </g>
        ))}

        <text x="152" y="228" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="1.6" fill="#F5F3EE" opacity="0.3">
          {combo.products.length} SERVICIOS
        </text>

        <g transform="translate(300 150)">
          <circle r="30" fill="#B7FF00" />
          <text y="-2" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="20" fill="#08080B">
            -{combo.discountPercent}%
          </text>
          <text y="14" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="6" letterSpacing="1.2" fill="#08080B" opacity="0.7">
            AHORRO
          </text>
        </g>
      </svg>
    );
  }

  if (style === "recibo") {
    const rows = combo.products.slice(0, 4);
    return (
      <svg viewBox="66 0 268 300" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`${id}-glow`} cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor={accent} stopOpacity="0.28" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="#08070C" />
        <rect width="400" height="300" fill={`url(#${id}-glow)`} />
        <g transform="rotate(-2 200 150)">
          <rect x="118" y="12" width="164" height="272" fill="#F5F3EE" />
          <path
            d="M118 284 l10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 4 3V284Z"
            fill="#F5F3EE"
          />
          <text x="200" y="38" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="14" fill="#0B0910">
            NØVIX
          </text>
          <text x="200" y="52" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="6.5" letterSpacing="1.6" fill="#0B0910" opacity="0.45">
            {cut(combo.name.toUpperCase(), 24)}
          </text>
          <line x1="132" y1="62" x2="268" y2="62" stroke="#0B0910" strokeOpacity="0.2" strokeDasharray="3 3" />

          {rows.map((product, index) => (
            <g key={product.slug}>
              <text x="132" y={80 + index * 18} fontFamily="ui-monospace, monospace" fontSize="7" fill="#0B0910" opacity="0.75">
                {cut(product.name, 18)}
              </text>
              <text x="268" y={80 + index * 18} textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="7" fill="#0B0910" opacity="0.45" textDecoration="line-through">
                ${formatMoneyShort(product.price)}
              </text>
            </g>
          ))}

          <line x1="132" y1="152" x2="268" y2="152" stroke="#0B0910" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="132" y="170" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="1.2" fill="#0B0910" opacity="0.5">
            ANTES
          </text>
          <text x="268" y="170" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="8" fill="#0B0910" opacity="0.45" textDecoration="line-through">
            ${formatMoneyShort(combo.subtotal)}
          </text>
          <text x="132" y="188" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="1.2" fill="#0B0910" opacity="0.5">
            COMBO
          </text>
          <text x="268" y="190" textAnchor="end" fontFamily="Anton, Impact, sans-serif" fontSize="16" fill="#0B0910">
            ${formatMoneyShort(combo.total)}
          </text>

          <g transform="translate(200 216)">
            <rect x="-62" y="-16" width="124" height="32" fill="none" stroke="#0B0910" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 3" />
            <text y="-3" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="2" fill="#0B0910" opacity="0.85">
              AHORRAS
            </text>
            <text y="12" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="17" fill="#0B0910">
              ${formatMoneyShort(combo.savings)}
            </text>
          </g>

          <g opacity="0.5">
            {Array.from({ length: 24 }, (_, index) => (
              <rect
                key={index}
                x={132 + index * 5.6}
                y={244}
                width={index % 3 === 0 ? 2.6 : 1.4}
                height="18"
                fill="#0B0910"
              />
            ))}
          </g>
          <text x="200" y="274" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="6" letterSpacing="2" fill="#0B0910" opacity="0.35">
            GRACIAS POR TU COMPRA
          </text>
        </g>
      </svg>
    );
  }

  if (style === "orbita") {
    return (
      <svg viewBox="0 0 400 300" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`${id}-core`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={accent} stopOpacity="0.55" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-soft`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="#08070C" />
        <rect width="400" height="300" fill={`url(#${id}-core)`} opacity="0.55" />

        {products.map((product, index) => {
          const radius = 80 + index * 22;
          const angle = ((-120 + index * 85) * Math.PI) / 180;
          const dotX = 200 + radius * Math.cos(angle);
          const dotY = 150 + radius * Math.sin(angle) * 0.8;

          return (
            <g key={product.slug}>
              <circle
                cx="200"
                cy="150"
                r={radius}
                fill="none"
                stroke={product.accent}
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              <circle cx={dotX} cy={dotY} r="24" fill={product.accent} opacity="0.45" filter={`url(#${id}-soft)`} />
              <circle cx={dotX} cy={dotY} r="21" fill="#0B0910" stroke={product.accent} strokeWidth="1.4" />
              <BrandGlyph product={product} x={dotX} y={dotY} size={19} />
            </g>
          );
        })}

        <circle cx="200" cy="150" r="38" fill="#08070C" stroke="#2A2733" />
        <circle cx="200" cy="150" r="44" fill="none" stroke={accent} strokeOpacity="0.35" />
        <text x="200" y="145" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="26" fill="#B7FF00">
          -{combo.discountPercent}%
        </text>
        <text x="200" y="162" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="5.5" letterSpacing="1.6" fill="#F5F3EE" opacity="0.5">
          AHORRO
        </text>

        <text x="200" y="288" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="3" fill="#F5F3EE" opacity="0.32">
          {combo.products.length} SERVICIOS EN ÓRBITA
        </text>
      </svg>
    );
  }

  const filled = Math.round((combo.discountPercent / 50) * 16);

  return (
    <svg viewBox="0 0 400 300" className="block h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.3" r="0.7">
          <stop offset="0" stopColor={accent} stopOpacity="0.35" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#08070C" />
      <rect width="400" height="300" fill={`url(#${id}-glow)`} />

      <text x="24" y="34" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="2.4" fill="#F5F3EE" opacity="0.4">
        COMBO ACTIVO
      </text>
      <text x="376" y="34" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="2.4" fill="#F5F3EE" opacity="0.25">
        NØVIX
      </text>

      <text x="200" y="126" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="76" fill="#B7FF00">
        -{combo.discountPercent}%
      </text>
      <text x="200" y="150" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="4" fill="#F5F3EE" opacity="0.5">
        AHORRAS ${formatMoneyShort(combo.savings)}
      </text>

      {Array.from({ length: 16 }, (_, index) => (
        <rect
          key={index}
          x={68 + index * 17}
          y={172}
          width="12"
          height="14"
          fill={index < filled ? "#B7FF00" : "#2A2733"}
        />
      ))}

      <g>
        {products.map((product, index) => (
          <g key={product.slug}>
            <rect x={68 + index * 92} y={206} width="80" height="34" fill="#F5F3EE" fillOpacity="0.04" stroke="#2A2733" />
            <BrandGlyph product={product} x={88 + index * 92} y={223} size={16} />
            <text x={104 + index * 92} y={226} fontFamily="ui-monospace, monospace" fontSize="6.5" letterSpacing="0.8" fill="#F5F3EE" opacity="0.55">
              {cut(product.name, 10)}
            </text>
          </g>
        ))}
      </g>

      <text x="200" y="270" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="3.4" fill="#F5F3EE" opacity="0.3">
        MÁS SERVICIOS · MENOS GASTOS
      </text>
    </svg>
  );
}
