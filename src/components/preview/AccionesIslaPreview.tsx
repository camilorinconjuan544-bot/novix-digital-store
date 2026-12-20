import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const WHATSAPP = whatsappLink("support");

function SignalCream({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`${compact ? "hidden xl:flex" : "flex"} items-center gap-2.5 rounded-full border border-black/10 bg-[#F4F1EA] px-3 py-1.5 text-black shadow-[0_8px_30px_rgba(0,0,0,0.08)]`}
    >
      <span className="h-7 w-px bg-black/20" />
      <div>
        <p className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-black/45">Señal abierta</p>
        <p className="mt-0.5 font-display text-[0.84rem] uppercase italic leading-none">Hoy · 24/7</p>
      </div>
    </div>
  );
}

function SignalGraphite({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`${compact ? "hidden xl:flex" : "flex"} items-center gap-2.5 rounded-full border border-white/10 bg-[#15151b] px-3 py-1.5 text-white/80 shadow-[0_12px_36px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.1)]`}
    >
      <span className="h-1.5 w-1.5 shrink-0 bg-[#A3E635]" />
      <div>
        <p className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/30">Señal abierta</p>
        <p className="mt-0.5 font-display text-[0.84rem] uppercase italic leading-none">Hoy · 24/7</p>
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
          ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition hover:border-white/50 hover:text-white"
          : "flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-black/60 transition hover:border-black hover:text-black"
      }
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="whatsapp" size={16} />
    </a>
  );
}

function CartPill({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  if (tone === "light") {
    return (
      <span className="flex h-10 items-center gap-2 rounded-full border border-black/15 bg-white/55 px-3 text-black/75">
        <Icon name="cart" size={16} />
        <span className={`${compact ? "hidden sm:inline" : "inline"} font-mono text-[0.54rem] uppercase tracking-[0.14em]`}>
          Carrito
        </span>
        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.46rem] font-bold text-black">2</span>
      </span>
    );
  }

  return (
    <span className="flex h-10 items-center gap-2 rounded-full border border-[#A3E635]/40 bg-[#A3E635]/10 px-3 text-[#D9F99D]">
      <Icon name="cart" size={16} />
      <span className={`${compact ? "hidden sm:inline" : "inline"} font-mono text-[0.54rem] uppercase tracking-[0.14em]`}>
        Carrito
      </span>
      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.46rem] font-bold text-black">2</span>
    </span>
  );
}

function CartIcon() {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#A3E635]/40 bg-[#A3E635]/10 text-[#D9F99D]">
      <Icon name="cart" size={16} />
      <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.44rem] font-bold text-black">
        2
      </span>
    </span>
  );
}

function UnaPieza({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
      <SignalCream compact={compact} />
      <span className={`${compact ? "hidden xl:block" : "block"} h-4 w-px bg-white/10`} />
      <WhatsCircle />
      <CartPill compact={compact} />
    </div>
  );
}

function SinCapsula({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <SignalCream compact={compact} />
      <WhatsCircle tone="light" />
      <CartPill tone="light" compact={compact} />
    </div>
  );
}

function CarritoIcono({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <SignalCream compact={compact} />
      <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <WhatsCircle />
        <CartIcon />
      </div>
    </div>
  );
}

function Grafito({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <SignalGraphite compact={compact} />
      <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <WhatsCircle />
        <CartPill compact={compact} />
      </div>
    </div>
  );
}

function HeaderSample({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#E6E8EE] text-[#0a0a0a]">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Logo variant="horizontal" className="shrink-0 text-[#0a0a0a]" />
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0b0b10] p-1 shadow-[0_18px_50px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] lg:flex">
          {NAV_LINKS.map((link, index) => (
            <span
              key={link.href}
              className={
                index === 0
                  ? "rounded-full bg-[#F4F1EA] px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-black"
                  : "rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/55"
              }
            >
              {link.label}
            </span>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}

function CloseUp({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[138px] items-center justify-center overflow-hidden bg-[#E6E8EE] px-4">
      <div className="scale-[1.35]">{children}</div>
    </div>
  );
}

const VARIANTS = [
  {
    id: "una-pieza",
    number: "01",
    name: "Una pieza",
    note: "Señal, WhatsApp y carrito dentro de una sola cápsula. El bloque se lee como un único control.",
    close: <UnaPieza />,
    full: <UnaPieza compact />,
  },
  {
    id: "sin-capsula",
    number: "02",
    name: "Sin cápsula",
    note: "Se elimina la cápsula exterior. La señal, el WhatsApp y el carrito quedan como tres piezas sueltas.",
    close: <SinCapsula />,
    full: <SinCapsula compact />,
  },
  {
    id: "carrito-icono",
    number: "03",
    name: "Carrito icono",
    note: "El carrito pasa a círculo con contador. Menos ancho, menos bloque verde y más aire.",
    close: <CarritoIcono />,
    full: <CarritoIcono compact />,
  },
  {
    id: "grafito",
    number: "04",
    name: "Grafito",
    note: "La placa crema se cambia por grafito. El conjunto se vuelve más sobrio y material.",
    close: <Grafito />,
    full: <Grafito compact />,
  },
];

export function AccionesIslaPreview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Acciones Isla</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Cuatro
              <br />
              <span className="italic text-[#F472B6]">acciones.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro mejoras solo para el bloque de señal + WhatsApp + carrito. El resto del header Isla no cambia.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={variant.id} className="scroll-mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#F472B6]">{variant.number}</span>
                  <h2 className="font-display text-xl uppercase leading-none">{variant.name}</h2>
                </div>
                <p className="max-w-xl text-[0.72rem] leading-relaxed text-white/40">{variant.note}</p>
              </div>

              <div className="overflow-hidden border border-white/15 bg-[#08080c] shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                <CloseUp>{variant.close}</CloseUp>
                <div className="border-t border-white/10">
                  <HeaderSample>{variant.full}</HeaderSample>
                </div>
                <div className="border-t border-white/10 bg-[#0b0b10] px-4 py-3">
                  <p className="font-mono text-[0.38rem] uppercase tracking-[0.18em] text-white/25">Así se ve en el header completo</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <a href="/preview/header-capsula-2" className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]">
            ← Ver la ronda de Isla
          </a>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y lo aplico al header real.
          </p>
        </div>
      </div>
    </main>
  );
}
