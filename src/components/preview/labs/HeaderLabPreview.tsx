"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NumberTicker } from "@/components/affectui/number-ticker";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const WHATSAPP = whatsappLink("support");

function WhatsCircle({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
        dark
          ? "border-void/15 text-void/60 hover:border-void/50 hover:text-void"
          : "border-bone/20 text-bone/60 hover:border-bone hover:text-bone"
      }`}
    >
      <Icon name="whatsapp" size={15} />
    </a>
  );
}

function MenuButton({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${
        dark ? "border-void/15 text-void/60" : "border-bone/20 text-bone/60"
      }`}
      aria-hidden="true"
    >
      <Icon name="menu" size={16} />
    </span>
  );
}

function CartPill({ dark = false }: { dark?: boolean }) {
  return (
    <button
      type="button"
      className={`flex h-9 items-center gap-2 rounded-full border px-3 transition ${
        dark
          ? "border-void/15 bg-void/5 text-void/80 hover:border-void/40 hover:text-void"
          : "border-bone/15 bg-bone/[0.03] text-bone/75 hover:border-bone/35 hover:text-bone"
      }`}
      aria-label="Abrir carrito, 2 artículos"
    >
      <Icon name="cart" size={15} />
      <span className="hidden font-mono text-[0.5rem] uppercase tracking-[0.12em] sm:inline">Carrito</span>
      <span className={`flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[0.4rem] font-bold ${dark ? "bg-acid text-bone" : "bg-bone text-void"}`}>
        2
      </span>
    </button>
  );
}

function Frame({
  id,
  label,
  title,
  note,
  children,
  dark = false,
}: {
  id: string;
  label: string;
  title: string;
  note: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">{label}</p>
          <h2 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-none text-void">{title}</h2>
        </div>
        <p className="max-w-sm text-[0.72rem] leading-relaxed text-void/45">{note}</p>
      </div>
      <div className={`relative overflow-hidden rounded-xl border border-line ${dark ? "bg-[#07070a]" : "bg-[#f4f1ea]"}`}>
        {children}
      </div>
    </section>
  );
}

function IslaHeader() {
  const [active, setActive] = useState("/catalogo");
  return (
    <div className="relative bg-[#f4f1ea] px-3 pt-3 text-bone">
      <div className="chrome-grid pointer-events-none absolute inset-0 opacity-20" />
      <div className="relative mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-[26px] border border-bone/10 bg-white/75 px-3 py-2.5 shadow-[0_24px_70px_rgba(10,10,10,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" className="text-bone" />
        </Link>
        <nav className="hidden items-center rounded-full border border-bone/10 bg-bone/[0.03] p-1 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => {
            const selected = active === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(link.href);
                }}
                className={`relative rounded-full px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] transition-colors ${
                  selected ? "text-void" : "text-bone/45 hover:text-bone"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="isla-active"
                    className="absolute inset-0 rounded-full bg-bone"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-bone/10 bg-white/60 px-2.5 py-1.5 xl:flex">
            <span className="pulse-dot h-1.5 w-1.5 bg-[#65a30d]" />
            <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-bone/50">Señal abierta · 24/7</span>
          </div>
          <WhatsCircle />
          <CartPill />
          <MenuButton />
        </div>
      </div>
      <div className="relative mx-auto max-w-[1320px] px-2 pb-8 pt-8">
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">Catálogo / 06 planes</p>
        <p className="mt-2 max-w-lg font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-[0.84]">
          La señal,
          <br />
          <span className="italic text-electric">sin ruido.</span>
        </p>
      </div>
    </div>
  );
}

function ConsolaHeader() {
  const [active, setActive] = useState("/catalogo");
  return (
    <div className="relative bg-[#07070a] text-void">
      <div className="chrome-grid pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative h-0.5 bg-[linear-gradient(90deg,transparent,#f472b6,#7c3aed,transparent)]" />
      <div className="relative mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" className="text-void" />
        </Link>
        <nav className="hidden items-center gap-0.5 border border-void/10 bg-void/[0.03] p-1 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => {
            const selected = active === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(link.href);
                }}
                className={`relative px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] transition-colors ${
                  selected ? "text-bone" : "text-void/40 hover:text-void"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="consola-active"
                    className="absolute inset-0 bg-acid"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 border-l border-void/10 pl-3 xl:flex">
            <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
            <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-void/35">Soporte / live</span>
          </div>
          <div className="flex h-9 items-center gap-1.5 border border-void/10 px-2 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-void/45">
            <Icon name="cart" size={13} />
            <span className="text-void"><NumberTicker value={2} /></span>
          </div>
          <WhatsCircle dark />
          <MenuButton dark />
        </div>
      </div>
      <div className="relative mx-auto max-w-[1320px] px-4 pb-8 pt-7">
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">NØVIX / consola</p>
        <p className="mt-2 max-w-lg font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-[0.84] text-void">
          Control
          <br />
          <span className="italic text-acid">total.</span>
        </p>
      </div>
    </div>
  );
}

function EditorialHeader() {
  const [active, setActive] = useState("/catalogo");
  return (
    <div className="relative bg-[#f8f9fb] text-bone">
      <div className="border-b border-bone/10 bg-bone text-void">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-1.5 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-void/45">
          <span>Envío digital inmediato</span>
          <span className="hidden sm:inline">Soporte humano · 24/7</span>
          <span className="hidden md:inline">Nequi · Bancolombia · Daviplata</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" className="text-bone" />
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => {
            const selected = active === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(link.href);
                }}
                className={`relative py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] transition-colors ${
                  selected ? "text-bone" : "text-bone/45 hover:text-bone"
                }`}
              >
                {link.label}
                {selected && (
                  <motion.span
                    layoutId="editorial-active"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-electric"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[0.36rem] uppercase tracking-[0.14em] text-bone/40 xl:flex">
            <span className="pulse-dot h-1.5 w-1.5 bg-[#65a30d]" />
            Abierto hoy
          </span>
          <WhatsCircle />
          <CartPill />
          <MenuButton />
        </div>
      </div>
      <div className="mx-auto max-w-[1320px] px-4 pb-8 pt-4">
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">Editorial / NØVIX</p>
        <p className="mt-2 max-w-lg font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-[0.84]">
          Tu señal.
          <br />
          <span className="italic text-electric">Tu criterio.</span>
        </p>
      </div>
    </div>
  );
}

function BuscadorHeader() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState("/catalogo");
  const reduce = useReducedMotion();

  return (
    <div className="relative bg-[#f4f1ea] text-bone">
      <div className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 py-3">
        <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
          <Logo variant="horizontal" className="text-bone" />
        </Link>
        <div className="relative hidden max-w-[420px] flex-1 sm:block">
          <label className="flex h-10 items-center gap-2 border border-bone/20 bg-white/60 px-3">
            <Icon name="search" size={14} className="shrink-0 text-electric" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 150)}
              placeholder="Buscar un plan, plataforma o combo…"
              className="w-full bg-transparent font-mono text-[0.46rem] uppercase tracking-[0.1em] text-bone outline-none placeholder:text-bone/30"
            />
            <span className="shrink-0 border border-bone/15 px-1.5 py-0.5 font-mono text-[0.34rem] uppercase tracking-[0.1em] text-bone/35">⌘K</span>
          </label>
          <AnimatePresence>
            {focused && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute left-0 right-0 top-[calc(100%+0.4rem)] z-20 border border-bone/15 bg-void p-2 shadow-[0_24px_60px_rgba(10,10,10,0.16)]"
              >
                <p className="px-2 py-1 font-mono text-[0.34rem] uppercase tracking-[0.14em] text-bone/35">
                  {query ? `Resultados para “${query}”` : "Búsquedas rápidas"}
                </p>
                {[
                  ["Netflix", "Streaming"],
                  ["Spotify Premium", "Música"],
                  ["Combo pantalla", "Combos"],
                ].map(([name, tag]) => (
                  <Link key={name} href="/catalogo" className="flex items-center justify-between px-2 py-2 transition hover:bg-bone/[0.04]">
                    <span className="font-display text-[0.9rem] uppercase text-bone">{name}</span>
                    <span className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-bone/35">{tag}</span>
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <WhatsCircle />
          <CartPill />
          <MenuButton />
        </div>
      </div>
      <div className="mx-auto flex max-w-[1320px] items-center gap-5 overflow-x-auto border-t border-bone/10 px-4 py-2">
        {NAV_LINKS.map((link) => {
          const selected = active === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                setActive(link.href);
              }}
              className={`relative shrink-0 py-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] transition-colors ${
                selected ? "text-bone" : "text-bone/40 hover:text-bone"
              }`}
            >
              {link.label}
              {selected && (
                <motion.span
                  layoutId="buscador-active"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-electric"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
            </Link>
          );
        })}
      </div>
      <div className="mx-auto max-w-[1320px] px-4 pb-8 pt-5">
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">Explorar / catálogo</p>
        <p className="mt-2 max-w-lg font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-[0.84]">
          Encuentra
          <br />
          <span className="italic text-electric">tu señal.</span>
        </p>
      </div>
    </div>
  );
}

export function HeaderLabPreview() {
  return (
    <div className="min-h-screen bg-bone text-void">
      <header className="sticky top-0 z-50 border-b border-line bg-bone/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-void" />
            <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-void/45 sm:inline">Cabecera / 4 ideas</span>
          </div>
          <nav className="order-3 flex w-full gap-4 overflow-x-auto font-mono text-[0.44rem] uppercase tracking-[0.12em] text-void/45 sm:order-2 sm:w-auto">
            {["01", "02", "03", "04"].map((n) => <a key={n} href={`#header-${n}`} className="shrink-0 hover:text-acid">{n}</a>)}
          </nav>
          <div className="order-2 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] sm:order-3">
            <Link href="/preview/labs" className="text-void/45 hover:text-void">Laboratorio</Link>
            <Link href="/" className="text-acid hover:text-void">Home →</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-void px-5 pb-12 pt-16 text-bone lg:px-8 lg:pt-20">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">Cabecera / propuesta</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,6rem)] uppercase leading-[0.84] tracking-[-0.02em]">
            Cuatro formas
            <br />
            <span className="italic text-acid">de entrar.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-bone/45">
            La cabecera actual funciona, pero puede tener más carácter. Estas cuatro maquetas usan Motion y affectUI
            para probar jerarquía, contraste y navegación sin tocar el sitio real.
          </p>
          <div className="mt-7 grid gap-2 sm:grid-cols-4">
            {[
              ["01", "Isla de señal", "Motion"],
              ["02", "Barra de mando", "affectUI"],
              ["03", "Editorial", "Motion"],
              ["04", "Buscador", "Motion"],
            ].map(([n, name, tag]) => (
              <a key={n} href={`#header-${n}`} className="border border-line bg-surface/5 p-3 transition hover:border-acid/60 hover:bg-surface/10">
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">{n} / {tag}</span>
                <span className="mt-2 block font-display text-[1rem] uppercase leading-none text-bone">{name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1320px] space-y-12 px-5 py-12 lg:px-8 lg:py-16">
        <Frame id="header-01" label="01 / Motion" title="Isla de señal" note="Cabecera flotante, radio amplio y nav segmentada. Más aire, misma información.">
          <IslaHeader />
        </Frame>
        <Frame id="header-02" label="02 / affectUI" title="Barra de mando" note="Modo consola: nav como pestañas, estado en vivo y contador de carrito animado." dark>
          <ConsolaHeader />
        </Frame>
        <Frame id="header-03" label="03 / Motion" title="Editorial" note="Dos niveles: utilidad arriba, navegación limpia abajo. Menos pastillas, más marca.">
          <EditorialHeader />
        </Frame>
        <Frame id="header-04" label="04 / Motion" title="Buscador" note="El buscador entra al centro de la cabecera y la navegación queda como segunda línea.">
          <BuscadorHeader />
        </Frame>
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
