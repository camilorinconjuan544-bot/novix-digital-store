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
          ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 lg:hidden"
          : "flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-black/70 lg:hidden"
      }
      aria-hidden="true"
    >
      <Icon name="menu" size={18} />
    </span>
  );
}

function SignalPlate({
  tone = "cream",
  className = "",
}: {
  tone?: "cream" | "ink";
  className?: string;
}) {
  const shell =
    tone === "cream"
      ? "bg-[#F4F1EA] text-black"
      : "bg-black text-[#F4F1EA]";
  const rule = tone === "cream" ? "bg-black/20" : "bg-white/20";
  const label = tone === "cream" ? "text-black/45" : "text-white/45";

  return (
    <div className={`flex items-center gap-3 px-3.5 py-2 ${shell} ${className}`}>
      <span className={`h-8 w-px ${rule}`} />
      <div>
        <p className={`font-mono text-[0.38rem] uppercase tracking-[0.16em] ${label}`}>Señal abierta</p>
        <p className="mt-0.5 font-display text-[0.95rem] uppercase italic leading-none">Hoy · 24/7</p>
      </div>
    </div>
  );
}

function WhatsCircle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <a
      href={WHATSAPP}
      className={
        tone === "dark"
          ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/65 transition hover:border-white/55 hover:text-white"
          : "flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-black/60 transition hover:border-black hover:text-black"
      }
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="whatsapp" size={16} />
    </a>
  );
}

function CartPill({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (tone === "light") {
    return (
      <span className="flex h-10 items-center gap-2 rounded-full bg-black px-3 text-[#F4F1EA]">
        <Icon name="cart" size={16} />
        <span className="hidden font-mono text-[0.54rem] uppercase tracking-[0.14em] sm:inline">Carrito</span>
        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.46rem] font-bold text-black">2</span>
      </span>
    );
  }

  return (
    <span className="flex h-10 items-center gap-2 rounded-full border border-[#A3E635]/40 bg-[#A3E635]/10 px-3 text-[#D9F99D]">
      <Icon name="cart" size={16} />
      <span className="hidden font-mono text-[0.54rem] uppercase tracking-[0.14em] sm:inline">Carrito</span>
      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.46rem] font-bold text-black">2</span>
    </span>
  );
}

function IslaCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="h-px bg-[linear-gradient(90deg,transparent,#F472B6,#A3E635,transparent)]" />
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#0b0b10]/95 p-1 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] lg:flex">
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
          <SignalPlate className="hidden xl:flex rounded-full px-3 py-1.5" />
          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0b10]/95 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
            <WhatsCircle />
            <CartPill />
          </div>
          <MenuButton />
        </div>
      </div>
    </div>
  );
}

function DobleCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="border-b border-white/10 bg-[#0b0b10]">
        <div className="mx-auto flex h-8 max-w-[1320px] items-center justify-between gap-4 px-4 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/40">
          <span className="flex items-center gap-2 text-[#D9F99D]">
            <span className="h-1.5 w-1.5 bg-[#A3E635]" />
            Atención real
          </span>
          <span className="hidden sm:block">Pago validado · Soporte humano</span>
          <span>Bogotá · 24/7</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] lg:flex">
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
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            <SignalPlate className="hidden rounded-full px-3 py-1.5 xl:flex" />
            <WhatsCircle />
            <CartPill />
          </div>
          <MenuButton />
        </div>
      </div>
    </div>
  );
}

function ClaraCapsule() {
  return (
    <div className="bg-[#F4F1EA] text-black">
      <div className="border-b border-black/15">
        <div className="mx-auto flex h-8 max-w-[1320px] items-center justify-between gap-4 px-4 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-black/45">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#7C3AED]" />
            NØVIX / 012
          </span>
          <span className="hidden sm:block">Atención real · sin bots</span>
          <span>Bogotá · 24/7</span>
        </div>
      </div>
      <div className="border-b border-black/15 bg-[#F4F1EA]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1320px] items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
            <Logo variant="horizontal" className="text-black" />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-black/25 bg-white/45 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] lg:flex">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  index === 0
                    ? "rounded-full bg-black px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#F4F1EA]"
                    : "rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-black/50 transition hover:bg-black/5 hover:text-black"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <SignalPlate tone="ink" className="hidden xl:flex rounded-full px-3 py-1.5" />
            <WhatsCircle tone="light" />
            <CartPill tone="light" />
            <MenuButton tone="light" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MonolitoCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-4">
        <div className="mb-2 flex items-center justify-between gap-4 px-2 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-white/30">
          <span>NØVIX / 012</span>
          <span className="hidden sm:block">Atención real · Pago validado · Soporte humano</span>
          <span>Bogotá · 24/7</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0a0f] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)]">
          <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0 pl-2">
            <Logo variant="horizontal" />
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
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
          <div className="ml-auto flex items-center gap-1.5">
            <SignalPlate className="hidden xl:flex rounded-full px-3 py-1.5" />
            <WhatsCircle />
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
    id: "isla",
    number: "01",
    name: "Isla",
    note: "Sin barra de fondo: logo, cápsula de navegación y cápsula de acciones flotan por separado sobre la página.",
    tags: ["Flotante", "Tres piezas", "Aire"],
    node: <IslaCapsule />,
  },
  {
    id: "doble",
    number: "02",
    name: "Doble",
    note: "Dos cápsulas enfrentadas: navegación a la izquierda y acciones con señal dentro de la derecha.",
    tags: ["Modular", "Dos piezas", "Acciones"],
    node: <DobleCapsule />,
  },
  {
    id: "clara",
    number: "03",
    name: "Clara",
    note: "La cápsula en modo papel: fondo crema, pastilla activa negra y placa de señal invertida.",
    tags: ["Claro", "Papel", "Contraste"],
    node: <ClaraCapsule />,
  },
  {
    id: "monolito",
    number: "04",
    name: "Monolito",
    note: "Todo dentro de una sola cápsula, incluido el logo. La cabecera se lee como un único objeto.",
    tags: ["Una pieza", "Logo dentro", "Compacta"],
    node: <MonolitoCapsule />,
  },
];

export function HeaderCapsulaV2Preview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Cápsula 2.0</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Otra
              <br />
              <span className="italic text-[#F472B6]">cápsula.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro direcciones nuevas, no variaciones de la anterior. Cambia la estructura, el material y la
            relación entre navegación, señal y acciones.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={`v2-${variant.id}`} className="scroll-mt-8">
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
          <Link href="/preview/header-capsula" className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]">
            ← Ver la ronda anterior
          </Link>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y aplico la ganadora al header real.
          </p>
        </div>
      </div>
    </main>
  );
}
