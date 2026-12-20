"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

type Palette = {
  id: string;
  name: string;
  tag: string;
  note: string;
  page: string;
  island: string;
  islandBorder: string;
  logo: string;
  nav: string;
  navIdle: string;
  navActiveText: string;
  navActivePill: string;
  statusText: string;
  icon: string;
  cart: string;
  cartBadge: string;
  accentText: string;
  hero: string;
  heroMuted: string;
  dot: string;
  swatches: [string, string][];
};

const PALETTES: Palette[] = [
  {
    id: "01",
    name: "Marfil / bronce",
    tag: "Cálido editorial",
    note: "Marfil, cacao y bronce. Más cálido y de tienda premium, sin perder la isla.",
    page: "bg-[#f1eadf]",
    island: "bg-[#fbf7ef]/90",
    islandBorder: "border-[#b08d57]/25",
    logo: "text-[#2a1c12]",
    nav: "border-[#b08d57]/20 bg-[#2a1c12]/[0.04]",
    navIdle: "text-[#2a1c12]/45",
    navActiveText: "text-[#fbf7ef]",
    navActivePill: "bg-[#2a1c12]",
    statusText: "text-[#2a1c12]/50",
    icon: "border-[#2a1c12]/20 text-[#2a1c12]/60",
    cart: "border-[#b08d57]/30 bg-[#b08d57]/10 text-[#2a1c12]/80",
    cartBadge: "bg-[#b08d57] text-[#fbf7ef]",
    accentText: "text-[#9a6b2f]",
    hero: "text-[#2a1c12]",
    heroMuted: "text-[#2a1c12]/45",
    dot: "#b08d57",
    swatches: [
      ["Marfil", "#FBF7EF"],
      ["Cacao", "#2A1C12"],
      ["Bronce", "#B08D57"],
      ["Papel", "#F1EADF"],
    ],
  },
  {
    id: "02",
    name: "Nocturna / ácido",
    tag: "Consola NØVIX",
    note: "Grafito casi negro, verde ácido y una isla que se separa del hero por contraste.",
    page: "bg-[#07070a]",
    island: "bg-[#08080c]/95",
    islandBorder: "border-[#a3e635]/20",
    logo: "text-[#f2f4f8]",
    nav: "border-white/10 bg-white/[0.04]",
    navIdle: "text-white/45",
    navActiveText: "text-[#07070a]",
    navActivePill: "bg-[#a3e635]",
    statusText: "text-white/45",
    icon: "border-white/15 text-white/60",
    cart: "border-[#a3e635]/25 bg-[#a3e635]/10 text-[#d9f99d]",
    cartBadge: "bg-[#a3e635] text-[#07070a]",
    accentText: "text-[#a3e635]",
    hero: "text-[#f2f4f8]",
    heroMuted: "text-white/40",
    dot: "#a3e635",
    swatches: [
      ["Grafito", "#08080C"],
      ["Ácido", "#A3E635"],
      ["Humo", "#F2F4F8"],
      ["Noche", "#07070A"],
    ],
  },
  {
    id: "03",
    name: "Azul / cian",
    tag: "Señal técnica",
    note: "Azul profundo y cian. Una lectura más tecnológica y de servicio, con la misma estructura.",
    page: "bg-[#071426]",
    island: "bg-[#0b1b33]/95",
    islandBorder: "border-[#38bdf8]/25",
    logo: "text-[#e0f2fe]",
    nav: "border-[#38bdf8]/15 bg-white/[0.04]",
    navIdle: "text-[#dbeafe]/45",
    navActiveText: "text-[#07111f]",
    navActivePill: "bg-[#38bdf8]",
    statusText: "text-[#dbeafe]/45",
    icon: "border-[#38bdf8]/25 text-[#dbeafe]/60",
    cart: "border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#bae6fd]",
    cartBadge: "bg-[#38bdf8] text-[#07111f]",
    accentText: "text-[#38bdf8]",
    hero: "text-[#e0f2fe]",
    heroMuted: "text-[#dbeafe]/40",
    dot: "#38bdf8",
    swatches: [
      ["Abismo", "#071426"],
      ["Navy", "#0B1B33"],
      ["Cian", "#38BDF8"],
      ["Hielo", "#E0F2FE"],
    ],
  },
  {
    id: "04",
    name: "Porcelana / magenta",
    tag: "Cromo suave",
    note: "Blanco porcelana con magenta de marca. La opción más luminosa y más NØVIX.",
    page: "bg-[#f7f3f0]",
    island: "bg-[#fdf7f4]/90",
    islandBorder: "border-[#db2777]/20",
    logo: "text-[#1a1114]",
    nav: "border-[#db2777]/15 bg-[#1a1114]/[0.03]",
    navIdle: "text-[#1a1114]/45",
    navActiveText: "text-[#fdf7f4]",
    navActivePill: "bg-[#db2777]",
    statusText: "text-[#1a1114]/50",
    icon: "border-[#1a1114]/20 text-[#1a1114]/60",
    cart: "border-[#db2777]/25 bg-[#db2777]/10 text-[#1a1114]/80",
    cartBadge: "bg-[#db2777] text-[#fdf7f4]",
    accentText: "text-[#db2777]",
    hero: "text-[#1a1114]",
    heroMuted: "text-[#1a1114]/45",
    dot: "#db2777",
    swatches: [
      ["Porcelana", "#FDF7F4"],
      ["Tinta", "#1A1114"],
      ["Magenta", "#DB2777"],
      ["Lino", "#F7F3F0"],
    ],
  },
];

function ColorIsla({ palette }: { palette: Palette }) {
  return (
    <div className={`${palette.page} px-3 pt-3`}>
      <div
        className={`mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-[26px] border px-3 py-2.5 shadow-[0_24px_70px_rgba(10,10,10,0.12),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-xl ${palette.island} ${palette.islandBorder}`}
      >
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" className={palette.logo} />
        </Link>
        <nav className={`hidden items-center gap-1 rounded-full border p-1 lg:flex ${palette.nav}`} aria-label="Navegación principal">
          {NAV_LINKS.map((link, index) => (
            <span
              key={link.href}
              className={`relative rounded-full px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] ${
                index === 0 ? palette.navActiveText : palette.navIdle
              }`}
            >
              {index === 0 && <span className={`absolute inset-0 rounded-full ${palette.navActivePill}`} />}
              <span className="relative z-10">{link.label}</span>
            </span>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className={`hidden items-center gap-2 rounded-full border px-2.5 py-1.5 xl:flex ${palette.icon}`}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: palette.dot }} />
            <span className={`font-mono text-[0.36rem] uppercase tracking-[0.14em] ${palette.statusText}`}>
              Señal abierta · 24/7
            </span>
          </div>
          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className={`flex h-9 w-9 items-center justify-center rounded-full border ${palette.icon}`}
          >
            <Icon name="whatsapp" size={15} />
          </a>
          <span className={`flex h-9 items-center gap-2 rounded-full border px-3 ${palette.cart}`}>
            <Icon name="cart" size={15} />
            <span className="hidden font-mono text-[0.5rem] uppercase tracking-[0.12em] sm:inline">Carrito</span>
            <span className={`flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[0.4rem] font-bold ${palette.cartBadge}`}>
              2
            </span>
          </span>
          <span className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${palette.icon}`}>
            <Icon name="menu" size={16} />
          </span>
        </div>
      </div>
      <div className="mx-auto max-w-[1320px] px-4 pb-8 pt-7">
        <p className={`font-mono text-[0.4rem] uppercase tracking-[0.14em] ${palette.accentText}`}>Catálogo / 06 planes</p>
        <p className={`mt-2 max-w-lg font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-[0.84] ${palette.hero}`}>
          La señal,
          <br />
          <span className={`italic ${palette.accentText}`}>sin ruido.</span>
        </p>
        <p className={`mt-3 max-w-sm text-[0.72rem] leading-relaxed ${palette.heroMuted}`}>
          Series, música y anime con activación asistida y precio claro.
        </p>
      </div>
    </div>
  );
}

function PaletteCard({ palette }: { palette: Palette }) {
  return (
    <section id={`color-${palette.id}`} className="scroll-mt-24">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">{palette.id} / {palette.tag}</p>
          <h2 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-none text-void">{palette.name}</h2>
        </div>
        <p className="max-w-sm text-[0.72rem] leading-relaxed text-void/45">{palette.note}</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-line">
        <ColorIsla palette={palette} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {palette.swatches.map(([name, hex]) => (
          <div key={hex} className="flex items-center gap-2 border border-line bg-surface/5 px-2.5 py-1.5">
            <span className="h-3 w-3 border border-white/10" style={{ backgroundColor: hex }} />
            <span className="font-mono text-[0.38rem] uppercase tracking-[0.12em] text-void/60">{name}</span>
            <span className="font-mono text-[0.34rem] uppercase tracking-[0.1em] text-void/30">{hex}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HeaderColorLabPreview() {
  return (
    <div className="min-h-screen bg-bone text-void">
      <header className="sticky top-0 z-50 border-b border-line bg-bone/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-void" />
            <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-void/45 sm:inline">Isla / colores</span>
          </div>
          <nav className="order-3 flex w-full gap-4 overflow-x-auto font-mono text-[0.44rem] uppercase tracking-[0.12em] text-void/45 sm:order-2 sm:w-auto">
            {PALETTES.map((palette) => (
              <a key={palette.id} href={`#color-${palette.id}`} className="shrink-0 hover:text-acid">{palette.id}</a>
            ))}
          </nav>
          <div className="order-2 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] sm:order-3">
            <Link href="/preview/labs/header" className="text-void/45 hover:text-void">Header</Link>
            <Link href="/preview/labs" className="text-void/45 hover:text-void">Laboratorio</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-void px-5 pb-12 pt-16 text-bone lg:px-8 lg:pt-20">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">Isla de señal / color</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,6rem)] uppercase leading-[0.84] tracking-[-0.02em]">
            Cuatro colores.
            <br />
            <span className="italic text-acid">Una isla.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-bone/45">
            La estructura de la isla no cambia. Cambia la temperatura: cálida, nocturna, técnica o luminosa.
            Elige una y la aplico al header real.
          </p>
          <div className="mt-7 grid gap-2 sm:grid-cols-4">
            {PALETTES.map((palette) => (
              <a key={palette.id} href={`#color-${palette.id}`} className="border border-line bg-surface/5 p-3 transition hover:border-acid/60 hover:bg-surface/10">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5" style={{ backgroundColor: palette.dot }} />
                  <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">{palette.id}</span>
                </span>
                <span className="mt-2 block font-display text-[1rem] uppercase leading-none text-bone">{palette.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1320px] space-y-12 px-5 py-12 lg:px-8 lg:py-16">
        {PALETTES.map((palette) => (
          <PaletteCard key={palette.id} palette={palette} />
        ))}
      </main>

      <section className="bg-void px-5 py-12 text-bone lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 border border-acid/50 bg-acid/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">Elige una</p>
            <p className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[0.9] text-bone">Dime 01, 02, 03 o 04.</p>
          </div>
          <Link href="/" className="inline-flex h-11 items-center border border-bone/25 px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-acid hover:text-acid">
            Ver home actual
          </Link>
        </div>
      </section>
    </div>
  );
}
