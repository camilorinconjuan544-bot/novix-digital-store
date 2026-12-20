import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const WHATSAPP = whatsappLink("support");

function MenuButton() {
  return (
    <span
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 lg:hidden"
      aria-hidden="true"
    >
      <Icon name="menu" size={18} />
    </span>
  );
}

function SignalGlass({
  tone = "smoke",
  className = "",
}: {
  tone?: "smoke" | "graphite" | "green";
  className?: string;
}) {
  const shell =
    tone === "green"
      ? "border-[#A3E635]/20 bg-[#A3E635]/[0.07] text-[#D9F99D]"
      : tone === "graphite"
        ? "border-white/10 bg-[#15151b] text-white/80"
        : "border-white/10 bg-white/[0.04] text-white/75";
  const label = tone === "green" ? "text-[#A3E635]/60" : "text-white/30";

  return (
    <div className={`flex items-center gap-2.5 rounded-full border px-3 py-1.5 ${shell} ${className}`}>
      <span className="h-1.5 w-1.5 shrink-0 bg-[#A3E635]" />
      <div>
        <p className={`font-mono text-[0.36rem] uppercase tracking-[0.16em] ${label}`}>Señal abierta</p>
        <p className="mt-0.5 font-display text-[0.86rem] uppercase italic leading-none">Hoy · 24/7</p>
      </div>
    </div>
  );
}

function WhatsCircle() {
  return (
    <a
      href={WHATSAPP}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-white/40 hover:text-white"
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="whatsapp" size={16} />
    </a>
  );
}

function CartPill() {
  return (
    <span className="flex h-10 items-center gap-2 rounded-full border border-[#A3E635]/30 bg-[#A3E635]/[0.08] px-3 text-[#D9F99D]">
      <Icon name="cart" size={16} />
      <span className="hidden font-mono text-[0.54rem] uppercase tracking-[0.14em] sm:inline">Carrito</span>
      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A3E635] px-1 font-mono text-[0.46rem] font-bold text-black">2</span>
    </span>
  );
}

function NavCapsule({
  active = "smoke",
}: {
  active?: "smoke" | "line" | "graphite" | "green";
}) {
  return (
    <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0b0b10]/95 p-1 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] lg:flex">
      {NAV_LINKS.map((link, index) => {
        if (index === 0) {
          if (active === "line") {
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:bg-[#A3E635]"
              >
                {link.label}
              </Link>
            );
          }
          if (active === "graphite") {
            return (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/10 bg-[#22222b] px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
              >
                {link.label}
              </Link>
            );
          }
          if (active === "green") {
            return (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[#A3E635]/20 bg-[#A3E635]/[0.09] px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#D9F99D]"
              >
                {link.label}
              </Link>
            );
          }
          return (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full bg-white/[0.09] px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              {link.label}
            </Link>
          );
        }

        return (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-3.5 py-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/45 transition hover:bg-white/5 hover:text-white"
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function HumoCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)]" />
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" />
        </Link>
        <NavCapsule active="smoke" />
        <div className="flex items-center gap-2">
          <SignalGlass tone="smoke" className="hidden xl:flex" />
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10]/95 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <WhatsCircle />
            <CartPill />
          </div>
          <MenuButton />
        </div>
      </div>
    </div>
  );
}

function LineaCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" />
        </Link>
        <NavCapsule active="line" />
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2.5 border-l border-white/15 pl-4 xl:flex">
            <span className="h-1.5 w-1.5 bg-[#A3E635]" />
            <div>
              <p className="font-mono text-[0.36rem] uppercase tracking-[0.16em] text-white/30">Señal abierta</p>
              <p className="mt-0.5 font-display text-[0.86rem] uppercase italic leading-none text-white/75">Hoy · 24/7</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10]/95 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <WhatsCircle />
            <CartPill />
          </div>
          <MenuButton />
        </div>
      </div>
    </div>
  );
}

function GrafitoCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="h-px bg-white/10" />
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" />
        </Link>
        <NavCapsule active="graphite" />
        <div className="flex items-center gap-2">
          <SignalGlass tone="graphite" className="hidden xl:flex" />
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10]/95 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <WhatsCircle />
            <CartPill />
          </div>
          <MenuButton />
        </div>
      </div>
    </div>
  );
}

function VerdeCapsule() {
  return (
    <div className="bg-[#07070a] text-white">
      <div className="h-px bg-[#A3E635]/35" />
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" />
        </Link>
        <NavCapsule active="green" />
        <div className="flex items-center gap-2">
          <SignalGlass tone="green" className="hidden xl:flex" />
          <div className="flex items-center gap-1.5 rounded-full border border-[#A3E635]/15 bg-[#0b0b10]/95 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <WhatsCircle />
            <CartPill />
          </div>
          <MenuButton />
        </div>
      </div>
    </div>
  );
}

const VARIANTS = [
  {
    id: "humo",
    number: "01",
    name: "Humo",
    note: "La isla baja el contraste: pastilla activa en humo translúcido y señal en vidrio oscuro, sin crema.",
    tags: ["Sin blanco", "Humo", "Vidrio"],
    node: <HumoCapsule />,
  },
  {
    id: "linea",
    number: "02",
    name: "Línea",
    note: "Sin rellenos: la sección activa se marca con una línea verde y la señal se lee como texto al lado.",
    tags: ["Outline", "Línea", "Texto"],
    node: <LineaCapsule />,
  },
  {
    id: "grafito",
    number: "03",
    name: "Grafito",
    note: "Activo y señal en grises materiales. La cápsula se siente como una pieza de hardware.",
    tags: ["Grafito", "Metal", "Sobrio"],
    node: <GrafitoCapsule />,
  },
  {
    id: "verde",
    number: "04",
    name: "Verde",
    note: "El acento verde reemplaza el blanco: activo y señal en verde apagado, sin bloques claros.",
    tags: ["Verde", "Acento", "Oscuro"],
    node: <VerdeCapsule />,
  },
];

export function HeaderCapsulaV3Preview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Isla sin blanco</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Menos
              <br />
              <span className="italic text-[#F472B6]">blanco.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro formas de mantener la Isla y bajar el contraste. La navegación y la señal dejan de ser
            bloques claros y pasan a humo, línea, grafito o verde.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={`v3-${variant.id}`} className="scroll-mt-8">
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
          <Link href="/preview/header-capsula-2" className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]">
            ← Ver la ronda de Isla
          </Link>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y aplico la ganadora al header real.
          </p>
        </div>
      </div>
    </main>
  );
}
