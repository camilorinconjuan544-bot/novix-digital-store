import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const WHATSAPP = whatsappLink("support");

function MenuButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      className={
        tone === "dark"
          ? "flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 lg:hidden"
          : "flex h-10 w-10 items-center justify-center border border-black/20 text-black/70 lg:hidden"
      }
      aria-hidden="true"
    >
      <Icon name="menu" size={18} />
    </span>
  );
}

function CapsuleHeader() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="border-b border-white/10 bg-[linear-gradient(90deg,#111116,#1b1b22_50%,#111116)]">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-white/45">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#A3E635]" />
            Atención real · sin bots
          </span>
          <span className="hidden sm:block">Bogotá · 24/7</span>
          <a href={WHATSAPP} className="flex items-center gap-1.5 text-white/60 transition hover:text-white">
            WhatsApp <Icon name="arrowUpRight" size={11} />
          </a>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#0a0a0f]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio">
            <Logo variant="horizontal" />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] lg:flex">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  index === 0
                    ? "rounded-full bg-white px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-black"
                    : "rounded-full px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/50 transition hover:bg-white/10 hover:text-white"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-3 border-l border-white/15 pl-4 xl:flex">
              <div className="flex items-center gap-3 bg-[#F4F1EA] px-3.5 py-2 text-black">
                <span className="h-8 w-px bg-black/20" />
                <div>
                  <p className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-black/45">Señal abierta</p>
                  <p className="mt-0.5 font-display text-[0.95rem] uppercase italic leading-none">Hoy · 24/7</p>
                </div>
              </div>
            </div>
            <a
              href={WHATSAPP}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/70 transition hover:border-white/60 hover:text-white"
              aria-label="Contactar por WhatsApp"
            >
              <Icon name="whatsapp" size={16} />
            </a>
            <span className="flex h-10 items-center gap-2 rounded-full border border-[#A3E635]/40 bg-[#A3E635]/10 px-3 text-[#D9F99D]">
              <Icon name="cart" size={16} />
              <span className="hidden font-mono text-[0.56rem] uppercase tracking-[0.14em] sm:inline">Carrito</span>
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.48rem] font-bold text-black">2</span>
            </span>
            <MenuButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorialHeader() {
  return (
    <div className="bg-[#F4F1EA] text-[#0B0B0B]">
      <div className="border-b border-black/15">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-black/45">
          <span>Edición 012 · Diciembre</span>
          <span className="hidden sm:block">Atención personalizada · Condiciones claras</span>
          <a href={WHATSAPP} className="flex items-center gap-1.5 text-black/55 transition hover:text-black">
            WhatsApp <Icon name="arrowUpRight" size={11} />
          </a>
        </div>
      </div>
      <div className="border-b border-black/20">
        <div className="mx-auto flex h-[86px] max-w-[1280px] items-center justify-between gap-6 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio">
            <Logo variant="horizontal" className="text-[#0B0B0B]" />
          </Link>
          <nav className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-baseline gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-black/55 transition hover:text-black"
              >
                <span className="text-[0.42rem] text-black/25">{String(index + 1).padStart(2, "0")}</span>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <div className="hidden border-l border-black/20 pl-4 md:block">
              <p className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-black/35">Señal abierta</p>
              <p className="mt-1 font-display text-sm uppercase italic leading-none">Hoy · 24/7</p>
            </div>
            <span className="flex items-center gap-2 border-b border-black pb-1 font-mono text-[0.54rem] uppercase tracking-[0.14em]">
              Carrito <span className="text-black/40">02</span>
            </span>
            <MenuButton tone="light" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ConsoleHeader() {
  return (
    <div className="bg-[#050507] text-white">
      <div className="border-b border-[#A3E635]/20 bg-[#080b08]">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-[#A3E635]/75">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse bg-[#A3E635]" />
            NØVIX OS v2.0
          </span>
          <span className="hidden items-center gap-4 sm:flex">
            <span>SEÑAL · OK</span>
            <span>PAGO · OK</span>
            <span>SOPORTE · HUMANO</span>
          </span>
          <span className="text-white/35">SISTEMA EN LÍNEA</span>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#07070b] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:32px_32px]">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
            <Logo variant="horizontal" />
          </Link>
          <nav className="hidden items-stretch self-stretch lg:flex">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  index === 0
                    ? "relative flex items-center gap-1.5 border-l border-white/10 px-3 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#A3E635]"
                    : "flex items-center gap-1.5 border-l border-white/10 px-3 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-white/45 transition hover:bg-white/5 hover:text-white"
                }
              >
                <span className="text-[0.38rem] text-white/25">CH{String(index + 1).padStart(2, "0")}</span>
                {link.label}
                {index === 0 && <span className="absolute inset-x-2 top-0 h-px bg-[#A3E635]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP}
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/55 transition hover:border-[#A3E635]/50 hover:text-[#A3E635]"
              aria-label="Contactar por WhatsApp"
            >
              <Icon name="whatsapp" size={16} />
            </a>
            <span className="flex h-10 items-center gap-2 border border-[#A3E635]/35 bg-[#A3E635]/10 px-3 text-[#D9F99D]">
              <Icon name="cart" size={16} />
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em]">CART</span>
              <span className="flex h-4 min-w-4 items-center justify-center bg-[#A3E635] px-1 font-mono text-[0.48rem] font-bold text-black">02</span>
            </span>
            <MenuButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function BoutiqueHeader() {
  return (
    <div className="bg-[#FBF9F4] text-[#111111]">
      <div className="border-b border-black/10">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-black/45">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#7C3AED]" />
            Atención personalizada
          </span>
          <span className="hidden sm:block">Condiciones claras · Pago validado</span>
          <a href={WHATSAPP} className="flex items-center gap-1.5 text-black/55 transition hover:text-black">
            WhatsApp <Icon name="arrowUpRight" size={11} />
          </a>
        </div>
      </div>
      <div className="border-b border-black/15 bg-[#FBF9F4]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1280px] items-center justify-between gap-6 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
            <Logo variant="horizontal" className="text-[#111111]" />
          </Link>
          <Link
            href="/catalogo"
            className="hidden max-w-[430px] flex-1 items-center gap-2 border-b border-black/20 pb-2 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-black/35 transition hover:border-black hover:text-black md:flex"
          >
            <Icon name="search" size={15} />
            Buscar tu señal
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <a
              href={WHATSAPP}
              className="hidden h-10 w-10 items-center justify-center border border-black/15 text-black/55 transition hover:border-black hover:text-black md:flex"
              aria-label="Contactar por WhatsApp"
            >
              <Icon name="whatsapp" size={16} />
            </a>
            <span className="flex h-10 items-center gap-2 border border-black px-3">
              <Icon name="cart" size={16} />
              <span className="hidden font-mono text-[0.52rem] uppercase tracking-[0.12em] sm:inline">Carrito</span>
              <span className="flex h-4 min-w-4 items-center justify-center bg-[#7C3AED] px-1 font-mono text-[0.46rem] font-bold text-white">2</span>
            </span>
            <MenuButton tone="light" />
          </div>
        </div>
        <div className="border-t border-black/10">
          <div className="mx-auto flex h-10 max-w-[1280px] items-center gap-5 px-4 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-black/50">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-black">
                {link.label}
              </Link>
            ))}
            <span className="ml-auto hidden text-black/30 sm:block">Envío digital inmediato</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const VARIANTS = [
  {
    id: "capsula",
    number: "01",
    name: "Cápsula cromo",
    note: "Nav en cápsula metálica, señal abierta en placa crema y WhatsApp circular. Tecnología limpia, no fría.",
    tags: ["Cromo", "Pill nav", "Oscuro"],
    node: <CapsuleHeader />,
  },
  {
    id: "editorial",
    number: "02",
    name: "Editorial",
    note: "Cabecera de revista: folio, navegación numerada y bloque de señal abierta. Más marca, menos interfaz.",
    tags: ["Papel", "Índice", "Claro"],
    node: <EditorialHeader />,
  },
  {
    id: "consola",
    number: "03",
    name: "Consola NØVIX",
    note: "NØVIX OS con LEDs, canales y carrito tipo cartucho. La tienda se siente como encender una consola.",
    tags: ["Gaming", "Canales", "Neón"],
    node: <ConsoleHeader />,
  },
  {
    id: "boutique",
    number: "04",
    name: "Boutique",
    note: "Dos filas, buscador integrado y categorías separadas. Aire, orden y compra directa.",
    tags: ["Retail", "Buscador", "Minimal"],
    node: <BoutiqueHeader />,
  },
];

export function HeaderFormasPreview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Cabecera</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Cuatro
              <br />
              <span className="italic text-[#F472B6]">entradas.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro formas distintas de abrir la tienda. Misma marca, misma navegación, otra temperatura.
            Elige una y la llevo al header real.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={`opcion-${variant.id}`} className="scroll-mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#F472B6]">{variant.number}</span>
                  <h2 className="font-display text-xl uppercase leading-none">{variant.name}</h2>
                  <div className="hidden gap-1.5 sm:flex">
                    {variant.tags.map((tag) => (
                      <span key={tag} className="border border-white/15 px-2 py-1 font-mono text-[0.36rem] uppercase tracking-[0.12em] text-white/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="max-w-xl text-[0.72rem] leading-relaxed text-white/40">{variant.note}</p>
              </div>
              <div className="overflow-hidden border border-white/15 bg-[#08080c] shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                {variant.node}
                <div className="border-t border-white/10 bg-[#0b0b10] px-4 py-5 sm:px-6">
                  <p className="font-mono text-[0.38rem] uppercase tracking-[0.18em] text-white/25">Vista de página</p>
                  <p className="mt-2 max-w-2xl font-display text-2xl uppercase leading-none text-white/70 sm:text-3xl">
                    Tu entretenimiento, versión 2.0.
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <Link href="/" className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]">
            ← Volver a la tienda
          </Link>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y aplico la ganadora.
          </p>
        </div>
      </div>
    </main>
  );
}
