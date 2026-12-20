import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const WHATSAPP = whatsappLink("support");

function MenuButton() {
  return (
    <span
      className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 lg:hidden"
      aria-hidden="true"
    >
      <Icon name="menu" size={18} />
    </span>
  );
}

function SignalPlate({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 bg-[#F4F1EA] px-3.5 py-2 text-black ${className}`}>
      <span className="h-8 w-px bg-black/20" />
      <div>
        <p className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-black/45">Señal abierta</p>
        <p className="mt-0.5 font-display text-[0.95rem] uppercase italic leading-none">Hoy · 24/7</p>
      </div>
    </div>
  );
}

function WhatsCircle() {
  return (
    <a
      href={WHATSAPP}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/70 transition hover:border-white/60 hover:text-white"
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="whatsapp" size={16} />
    </a>
  );
}

function CartPill() {
  return (
    <span className="flex h-10 items-center gap-2 rounded-full border border-[#A3E635]/40 bg-[#A3E635]/10 px-3 text-[#D9F99D]">
      <Icon name="cart" size={16} />
      <span className="hidden font-mono text-[0.56rem] uppercase tracking-[0.14em] sm:inline">Carrito</span>
      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.48rem] font-bold text-black">2</span>
    </span>
  );
}

function AireCapsule() {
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
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-4">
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
                    ? "rounded-full bg-[#F4F1EA] px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-black"
                    : "rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/50 transition hover:bg-white/10 hover:text-white"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <SignalPlate className="hidden xl:flex" />
            <WhatsCircle />
            <CartPill />
            <MenuButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function DivididaCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="border-b border-white/10 bg-[#0b0b10]">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/40">
          <span className="flex items-center gap-2 text-[#D9F99D]">
            <span className="h-1.5 w-1.5 bg-[#A3E635]" />
            Atención real
          </span>
          <span className="hidden items-center gap-4 sm:flex">
            <span>Pago validado</span>
            <span className="h-3 w-px bg-white/15" />
            <span>Soporte humano</span>
          </span>
          <span>Bogotá · 24/7</span>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#0a0a0f]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio">
            <Logo variant="horizontal" />
          </Link>
          <nav className="hidden items-center rounded-full border border-white/15 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] lg:flex">
            {NAV_LINKS.map((link, index) => (
              <span key={link.href} className="flex items-center">
                {index === 3 && <span className="mx-1 h-4 w-px bg-white/15" />}
                <Link
                  href={link.href}
                  className={
                    index === 0
                      ? "rounded-full bg-white/10 px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#D9F99D]"
                      : "rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/50 transition hover:bg-white/10 hover:text-white"
                  }
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <SignalPlate className="hidden xl:flex" />
            <WhatsCircle />
            <CartPill />
            <MenuButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function SenalCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="border-b border-white/10 bg-[#0b0b10]">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/40">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#A3E635]" />
            NØVIX · Señal abierta
          </span>
          <span>Bogotá · 24/7</span>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#0a0a0f]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio">
            <Logo variant="horizontal" />
          </Link>
          <div className="hidden items-stretch lg:flex">
            <nav className="flex items-center gap-1 rounded-l-full border border-r-0 border-white/15 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    index === 0
                      ? "rounded-full bg-white px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-black"
                      : "rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/50 transition hover:bg-white/10 hover:text-white"
                  }
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <SignalPlate className="rounded-r-full border border-l-0 border-white/15" />
          </div>
          <div className="flex items-center gap-2">
            <WhatsCircle />
            <CartPill />
            <MenuButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function CromoCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="border-b border-black/15 bg-[#F4F1EA] text-black">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-black/45">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#7C3AED]" />
            NØVIX / 012
          </span>
          <span className="hidden sm:block">Atención real · sin bots</span>
          <a href={WHATSAPP} className="flex items-center gap-1.5 text-black/55 transition hover:text-black">
            WhatsApp <Icon name="arrowUpRight" size={11} />
          </a>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#0a0a0f]">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio">
            <Logo variant="horizontal" />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-white/25 bg-[linear-gradient(90deg,#2a2a35,#15151b_48%,#2a2a35)] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_30px_rgba(0,0,0,0.35)] lg:flex">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  index === 0
                    ? "rounded-full bg-[#F4F1EA] px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-black shadow-[0_1px_0_rgba(255,255,255,0.8)]"
                    : "rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/60 transition hover:bg-white/10 hover:text-white"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <SignalPlate className="hidden xl:flex" />
            <a
              href={WHATSAPP}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition hover:border-white/70 hover:text-white"
              aria-label="Contactar por WhatsApp"
            >
              <Icon name="whatsapp" size={16} />
            </a>
            <CartPill />
            <MenuButton />
          </div>
        </div>
      </div>
    </div>
  );
}

const VARIANTS = [
  {
    id: "aire",
    number: "01",
    name: "Aire",
    note: "La cápsula respira: pastilla activa crema, señal en placa y WhatsApp circular con más presencia.",
    tags: ["Limpia", "Crema", "Base"],
    node: <AireCapsule />,
  },
  {
    id: "dividida",
    number: "02",
    name: "Dividida",
    note: "Una cápsula, dos grupos: explorar y categorías. El divisor ordena seis enlaces sin agregar ruido.",
    tags: ["Grupos", "Orden", "Divisor"],
    node: <DivididaCapsule />,
  },
  {
    id: "senal",
    number: "03",
    name: "Señal integrada",
    note: "La placa de señal se suma al final de la cápsula. Todo el sistema se lee como una sola pieza.",
    tags: ["Una pieza", "Integrada", "Compacta"],
    node: <SenalCapsule />,
  },
  {
    id: "cromo",
    number: "04",
    name: "Cromo total",
    note: "Cápsula con degradado metálico y brillo interior. La más material, sin perder la legibilidad.",
    tags: ["Metal", "Brillo", "Y2K"],
    node: <CromoCapsule />,
  },
];

export function HeaderCapsulaPreview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Cápsula</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              La cápsula,
              <br />
              <span className="italic text-[#F472B6]">afinada.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro mejoras sobre la misma idea: navegación en cápsula, señal abierta y WhatsApp circular.
            Cambian la proporción, la agrupación y el material.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={`capsula-${variant.id}`} className="scroll-mt-8">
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
          <Link href="/preview/header-formas" className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]">
            ← Ver las cuatro cabeceras
          </Link>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y aplico la ganadora al header real.
          </p>
        </div>
      </div>
    </main>
  );
}
