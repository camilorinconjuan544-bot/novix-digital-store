"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BrandArt } from "@/components/brand/BrandArt";
import { CrownMascot } from "@/components/brand/CrownMascot";
import { Logo } from "@/components/brand/Logo";
import { CompactProductCard } from "@/components/shop/CompactProductCard";
import { useCart } from "@/components/shop/CartProvider";
import { Icon, type IconName } from "@/components/ui/Icon";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { whatsappLink } from "@/lib/whatsapp";
import type { ProductView } from "@/lib/types";

const SIDEBAR = [
  { href: "/", label: "Inicio", icon: "home" as IconName },
  { href: "/catalogo", label: "Catálogo", icon: "grid" as IconName },
  { href: "/pedido", label: "Pedidos", icon: "package" as IconName },
  { href: "/contacto", label: "Soporte", icon: "headset" as IconName },
];

const CATEGORIES = [
  { slug: "streaming", label: "Streaming", copy: "Películas, series y más", icon: "play" as IconName },
  { slug: "musica", label: "Música", copy: "Todo el ritmo aquí", icon: "music" as IconName },
  { slug: "anime", label: "Anime", copy: "Tu mundo favorito", icon: "anime" as IconName },
  { slug: "digital", label: "Herramientas", copy: "Recursos digitales", icon: "settings" as IconName },
  { slug: "combos", label: "Combos", copy: "Ahorra más", icon: "gift" as IconName },
];

const CLUB_TIERS = [
  { name: "CORE", detail: "Acceso básico" },
  { name: "PLUS", detail: "Beneficios extra" },
  { name: "ELITE", detail: "Experiencia completa" },
];

function UrbanBackdrop() {
  return (
    <svg viewBox="0 0 1200 680" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="urban-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17171d" />
          <stop offset="0.55" stopColor="#0c0c10" />
          <stop offset="1" stopColor="#070709" />
        </linearGradient>
        <filter id="urban-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncA type="linear" slope="0.18" /></feComponentTransfer>
        </filter>
      </defs>
      <rect width="1200" height="680" fill="url(#urban-sky)" />
      <path d="M0 390 110 250 220 352 330 218 470 390 620 244 760 366 900 210 1030 354 1200 260V680H0Z" fill="#141419" />
      <path d="M0 470 140 340 280 442 410 330 560 470 710 348 870 458 1020 330 1200 452V680H0Z" fill="#0c0c10" />
      <g fill="#1c1c23" stroke="#34343e" strokeWidth="1.5" opacity="0.9">
        <path d="M70 560V470h36v90M116 560V440h52v120M178 560V490h28v70M224 560V420h64v140M300 560V465h36v95M346 560V450h48v110M610 560V470h44v90M664 560V430h58v130M732 560V485h28v75M778 560V445h66v115M854 560V480h34v80M900 560V425h54v135M964 560V470h42v90M1016 560V450h58v110M1084 560V495h32v65" />
        <path d="M0 560h1200v120H0z" fill="#08080a" />
      </g>
      <g stroke="#555560" strokeWidth="2" opacity="0.55">
        <path d="M0 330 1200 300M90 330 110 275M310 325 330 270M650 315 670 260M910 308 930 253M1100 303 1120 248" />
      </g>
      <g fill="#22222a" stroke="#6a6a76" strokeWidth="2">
        <path d="M330 280h74v34h-74zM330 260h74v18h-74zM337 314v22M397 314v22" />
        <path d="M700 258h64v30h-64zM700 240h64v16h-64zM706 288v20M758 288v20" />
      </g>
      <g fill="#0a0a0d" stroke="#7c3aed" strokeWidth="4" opacity="0.85">
        <path d="M248 560c-18-44-8-90 22-118 4 28 14 52 32 70-2-30 8-58 28-78 4 34 18 62 42 80 4-22 16-40 34-50-4 36 8 66 32 84Z" />
        <path d="M326 430v-44M298 414l28-28 28 28" fill="none" />
      </g>
      <g fill="none" stroke="#7c3aed" strokeLinecap="round" strokeWidth="8" opacity="0.9">
        <path d="M770 118c44-38 98-58 154-56M886 46c-10 18-10 38 0 56M908 54c-16 10-26 26-28 44" />
        <path d="M60 180c42-42 96-68 154-70M120 92c-8 24-4 48 10 68M154 88c-14 16-20 36-18 56" />
        <path d="M1040 520c-40-20-64-58-68-102M980 430c22 8 40 24 50 44" />
      </g>
      <g fill="#7c3aed" opacity="0.9">
        <path d="M1008 158 994 112 1026 128 1048 92 1070 128 1102 112 1088 158Z" />
        <path d="M1008 158h80" stroke="#070709" strokeWidth="5" />
      </g>
      <rect width="1200" height="680" filter="url(#urban-grain)" opacity="0.7" />
    </svg>
  );
}

function SidebarLink({ href, label, icon, active }: { href: string; label: string; icon: IconName; active: boolean }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 border px-3 py-2.5 font-mono text-[0.54rem] uppercase tracking-[0.13em] transition ${
        active
          ? "border-[#7c3aed]/50 bg-[#7c3aed]/20 text-[#e8e6ea]"
          : "border-transparent text-[#e8e6ea]/45 hover:border-white/10 hover:bg-white/[0.03] hover:text-[#e8e6ea]"
      }`}
    >
      <Icon name={icon} size={16} className={active ? "text-[#a78bfa]" : ""} />
      {label}
    </Link>
  );
}

function ClubCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden border border-[#7c3aed]/35 bg-[linear-gradient(135deg,#1a1029,#0b0b10_55%,#24103d)] ${compact ? "p-3" : "p-5 sm:p-7"}`}>
      <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#7c3aed]/20 blur-3xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className={`${compact ? "text-[0.42rem]" : "text-[0.5rem]"} font-mono uppercase tracking-[0.18em] text-[#a78bfa]`}>NØVIX CLUB</p>
          {compact ? (
            <h3 className="mt-1 font-display text-xl uppercase leading-[0.9] text-[#e8e6ea]">
              Únete al club
            </h3>
          ) : (
            <h3 className="mt-2 font-display text-3xl uppercase leading-[0.9] text-[#e8e6ea] sm:text-4xl">
              Únete y desbloquea
              <br />
              <span className="text-[#a78bfa]">beneficios exclusivos.</span>
            </h3>
          )}
          {compact && <p className="mt-1 text-[0.62rem] leading-snug text-[#e8e6ea]/45">Beneficios exclusivos.</p>}
          {!compact && (
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#e8e6ea]/50">
              Más que una tienda, una comunidad. Acceso anticipado, soporte prioritario y recompensas por tu señal.
            </p>
          )}
          <Link
            href="/combos"
            className={`${compact ? "mt-3 h-8 whitespace-nowrap text-[0.4rem]" : "mt-5 h-11 text-[0.5rem]"} inline-flex items-center gap-2 border border-[#a78bfa]/60 bg-[#e8e6ea] px-3 font-mono uppercase tracking-[0.12em] text-[#070709] transition hover:bg-[#a78bfa]`}
          >
            {compact ? "Unirme" : "Unirme ahora"}
            <Icon name="arrowRight" size={13} />
          </Link>
        </div>
        <CrownMascot className={compact ? "h-16 w-16 shrink-0" : "h-28 w-28 shrink-0 sm:h-36 sm:w-36"} />
      </div>
      {!compact && (
        <div className="relative mt-6 grid grid-cols-3 gap-2">
          {CLUB_TIERS.map((tier, index) => (
            <div key={tier.name} className={`border p-3 ${index === 2 ? "border-[#a78bfa]/70 bg-[#7c3aed]/15" : "border-white/10 bg-black/20"}`}>
              <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-[#a78bfa]">{tier.name}</p>
              <p className="mt-1 text-[0.68rem] leading-tight text-[#e8e6ea]/55">{tier.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CategoryGrid({ products }: { products: ProductView[] }) {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#a78bfa]">Explora</p>
          <h2 className="mt-1 font-display text-2xl uppercase leading-none text-[#e8e6ea]">Categorías</h2>
        </div>
        <Link href="/catalogo" className="flex items-center gap-1.5 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#a78bfa] hover:text-[#e8e6ea]">
          Ver todas
          <Icon name="arrowRight" size={12} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">
        {CATEGORIES.map((category) => {
          const product = products.find((item) => item.category.slug === category.slug);
          return (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className={`group relative min-h-[148px] overflow-hidden border border-white/10 bg-[#101014] p-4 transition hover:border-[#7c3aed]/60 ${category.slug === "combos" ? "col-span-2 md:col-span-1" : ""}`}
            >
              {product && (
                <span className="pointer-events-none absolute inset-0 opacity-20 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-30">
                  <BrandArt slug={product.slug} name={product.name} accent="#7c3aed" categorySlug={product.category.slug} style="caratula" />
                </span>
              )}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/55 to-transparent" />
              <span className="relative z-10 flex h-9 w-9 items-center justify-center border border-[#a78bfa]/35 bg-[#070709]/70 text-[#a78bfa]">
                <Icon name={category.icon} size={17} />
              </span>
              <div className="relative z-10 mt-7">
                <p className="font-display text-xl uppercase leading-none text-[#e8e6ea]">{category.label}</p>
                <p className="mt-1 text-[0.66rem] leading-tight text-[#e8e6ea]/45">{category.copy}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function StreetHome({ products }: { products: ProductView[] }) {
  const pathname = usePathname();
  const { totals, openCart, hydrated } = useCart();
  const items = products.length >= 4 ? products : FALLBACK_PRODUCTS;
  const [filter, setFilter] = useState("all");
  const categories = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((product) => map.set(product.category.slug, product.category.name));
    return Array.from(map.entries());
  }, [items]);
  const visible = filter === "all" ? items.slice(0, 8) : items.filter((item) => item.category.slug === filter).slice(0, 8);

  return (
    <div className="min-h-screen bg-[#070709] text-[#e8e6ea]">
      <div className="mx-auto flex max-w-[1600px]">
        <aside className="sticky top-0 hidden h-screen w-[236px] shrink-0 flex-col border-r border-white/10 bg-[#0a0a0d] px-3 py-5 lg:flex">
          <Link href="/" className="flex items-center gap-2 px-2" aria-label="NØVIX inicio">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[11px] ring-1 ring-[#7c3aed]/30">
              <Image src="/brand/isotipo.svg" alt="" width={40} height={40} className="h-10 w-10" />
            </span>
            <Logo variant="full" className="w-[152px]" />
          </Link>
          <nav className="mt-10 space-y-1" aria-label="Navegación principal">
            {SIDEBAR.map((item) => <SidebarLink key={item.href} {...item} active={pathname === item.href} />)}
            <Link href="/contacto" className="flex items-center gap-3 border border-transparent px-3 py-2.5 font-mono text-[0.54rem] uppercase tracking-[0.13em] text-[#e8e6ea]/45 transition hover:border-white/10 hover:bg-white/[0.03] hover:text-[#e8e6ea]">
              <Icon name="users" size={16} />
              Mi cuenta
            </Link>
          </nav>
          <div className="mt-8"><ClubCard compact /></div>
          <div className="mt-auto border-t border-white/10 pt-4">
            <div className="flex items-center justify-between px-2">
              <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#e8e6ea]/35">Modo noche</span>
              <span className="relative h-5 w-9 rounded-full border border-[#7c3aed]/50 bg-[#7c3aed]/30">
                <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-[#a78bfa]" />
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3 border border-white/10 bg-white/[0.03] p-2">
              <Image src="/brand/avatar.svg" alt="" width={34} height={34} className="h-8 w-8" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#e8e6ea]">NØVIX Studio</p>
                <p className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-[#a78bfa]">Club Elite</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1 pb-20 lg:pb-0">
          <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/90 px-3 py-3 backdrop-blur-xl sm:px-5">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex shrink-0 items-center gap-2 lg:hidden" aria-label="NØVIX inicio">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[9px] ring-1 ring-[#7c3aed]/30">
                  <Image src="/brand/isotipo.svg" alt="" width={32} height={32} className="h-8 w-8" />
                </span>
                <Logo variant="compact" className="h-8 w-[96px]" />
              </Link>
              <form action="/catalogo" className="relative hidden min-w-0 flex-1 sm:block">
                <Icon name="search" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#e8e6ea]/35" />
                <input name="q" placeholder="Buscar productos, servicios..." className="h-10 w-full border border-white/10 bg-white/[0.035] pl-9 pr-3 text-sm text-[#e8e6ea] outline-none transition placeholder:text-[#e8e6ea]/30 focus:border-[#7c3aed]/70" />
              </form>
              <div className="ml-auto flex items-center gap-2">
                <button type="button" className="relative flex h-9 w-9 items-center justify-center border border-white/10 text-[#e8e6ea]/55 transition hover:border-[#7c3aed]/60 hover:text-[#a78bfa]" aria-label="Notificaciones">
                  <Icon name="bell" size={15} />
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#a78bfa]" />
                </button>
                <button type="button" onClick={openCart} className="relative flex h-9 items-center gap-2 border border-[#7c3aed]/45 bg-[#7c3aed]/15 px-3 text-[#e8e6ea] transition hover:bg-[#7c3aed]/30" aria-label={`Abrir carrito, ${totals.count} artículos`}>
                  <Icon name="cart" size={15} />
                  <span className="hidden font-mono text-[0.46rem] uppercase tracking-[0.12em] sm:inline">Carrito</span>
                  {hydrated && totals.count > 0 && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#a78bfa] px-1 font-mono text-[0.4rem] font-bold text-[#070709]">{totals.count}</span>}
                </button>
                <Image src="/brand/avatar.svg" alt="Cuenta NØVIX" width={36} height={36} className="hidden h-9 w-9 sm:block" />
              </div>
            </div>
          </header>

          <main className="space-y-8 p-3 sm:p-5 lg:p-7">
            <section className="relative min-h-[500px] overflow-hidden border border-white/10 bg-[#0b0b0e]">
              <UrbanBackdrop />
              <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/55 to-transparent" />
              <div className="absolute inset-0 street-noise opacity-20" />
              <div className="relative z-10 flex min-h-[500px] flex-col justify-between p-5 sm:p-8 lg:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#e8e6ea]/55">
                    <span className="h-1.5 w-1.5 bg-[#a78bfa]" />
                    Medellín · Colombia
                  </div>
                  <CrownMascot className="h-20 w-20 sm:h-24 sm:w-24" />
                </div>
                <div className="max-w-3xl">
                  <Logo variant="full" className="w-[min(520px,88vw)]" />
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#e8e6ea]/55 sm:text-base">Streaming, música, anime y herramientas digitales. Tu entretenimiento, sin límites.</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link href="/catalogo" className="flex h-11 items-center gap-2 bg-[#7c3aed] px-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#070709] transition hover:bg-[#a78bfa]">
                      Explorar catálogo <Icon name="arrowRight" size={14} />
                    </Link>
                    <a href={whatsappLink("support")} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center gap-2 border border-white/20 px-5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#e8e6ea]/70 transition hover:border-[#a78bfa] hover:text-[#a78bfa]">
                      <Icon name="whatsapp" size={15} /> Soporte
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#e8e6ea]/35">
                    <span><span className="text-[#a78bfa]">●</span> Pago validado</span>
                    <span><span className="text-[#a78bfa]">●</span> Activación humana</span>
                    <span><span className="text-[#a78bfa]">●</span> Soporte real</span>
                  </div>
                  <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#a78bfa]">NØVIX / 2026</span>
                </div>
              </div>
            </section>

            <CategoryGrid products={items} />
            <ClubCard />

            <section id="planes" className="scroll-mt-24">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#a78bfa]">Catálogo / planes</p>
                  <h2 className="mt-1 font-display text-3xl uppercase leading-none text-[#e8e6ea] sm:text-4xl">Elige tu señal.</h2>
                </div>
                <Link href="/catalogo" className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#a78bfa] hover:text-[#e8e6ea]">Ver catálogo completo →</Link>
              </div>
              <div className="mb-4 flex flex-wrap gap-1.5">
                <button type="button" onClick={() => setFilter("all")} className={`border px-3 py-1.5 font-mono text-[0.44rem] uppercase tracking-[0.14em] transition ${filter === "all" ? "border-[#a78bfa] bg-[#a78bfa] text-[#070709]" : "border-white/15 text-[#e8e6ea]/45 hover:border-[#a78bfa]/50 hover:text-[#e8e6ea]"}`}>Todos</button>
                {categories.map(([slug, name]) => (
                  <button key={slug} type="button" onClick={() => setFilter(slug)} className={`border px-3 py-1.5 font-mono text-[0.44rem] uppercase tracking-[0.14em] transition ${filter === slug ? "border-[#a78bfa] bg-[#a78bfa] text-[#070709]" : "border-white/15 text-[#e8e6ea]/45 hover:border-[#a78bfa]/50 hover:text-[#e8e6ea]"}`}>{name}</button>
                ))}
              </div>
              <AnimatePresence mode="popLayout">
                <motion.div layout className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {visible.map((product, index) => <CompactProductCard key={product.slug} product={product} index={index} />)}
                </motion.div>
              </AnimatePresence>
            </section>

            <section className="grid gap-3 border border-white/10 bg-[#0d0d11] p-4 sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
              {[
                ["shield", "Pago validado", "Revisamos el comprobante antes de activar."],
                ["package", "Pedido con folio", "Consulta el estado real cuando quieras."],
                ["lock", "Nunca pedimos contraseñas", "La activación se hace contigo."],
                ["headset", "Soporte por WhatsApp", "Respondemos en horario hábil."],
              ].map(([icon, title, copy]) => (
                <div key={title} className="flex items-start gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-4 lg:last:border-r-0">
                  <span className="text-[#a78bfa]"><Icon name={icon as IconName} size={17} /></span>
                  <div>
                    <p className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-[#e8e6ea]/75">{title}</p>
                    <p className="mt-1 text-[0.72rem] leading-relaxed text-[#e8e6ea]/40">{copy}</p>
                  </div>
                </div>
              ))}
            </section>

            <section className="grid gap-4 border border-white/10 bg-[#0d0d11] p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#a78bfa]">Así funciona</p>
                <h2 className="mt-2 font-display text-3xl uppercase leading-[0.92] text-[#e8e6ea]">Elige. Paga.<br /><span className="text-[#a78bfa]">Sintoniza.</span></h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#e8e6ea]/45">Sin registro obligatorio. Te acompañamos por WhatsApp hasta que tu señal esté activa.</p>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {[["01", "Elige", "Escoge tu plataforma y plan."], ["02", "Paga", "Nequi, Bancolombia o el método disponible."], ["03", "Recibe", "Te enviamos los pasos de activación."]].map(([number, title, copy]) => (
                  <div key={number} className="border border-white/10 bg-black/20 p-3">
                    <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-[#a78bfa]">{number}</p>
                    <p className="mt-4 font-display text-xl uppercase leading-none text-[#e8e6ea]">{title}</p>
                    <p className="mt-2 text-[0.7rem] leading-relaxed text-[#e8e6ea]/40">{copy}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative overflow-hidden border border-[#7c3aed]/30 bg-[#0d0d11] px-5 py-10 text-center sm:px-8 sm:py-14">
              <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-[#7c3aed]/20 blur-3xl" />
              <p className="relative font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#a78bfa]">La señal te espera</p>
              <h2 className="relative mt-3 font-display text-[clamp(2.2rem,5vw,4.5rem)] uppercase leading-[0.88] text-[#e8e6ea]">Tu entretenimiento.<br /><span className="text-[#a78bfa]">Sin límites.</span></h2>
              <div className="relative mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/catalogo" className="flex h-11 items-center gap-2 bg-[#7c3aed] px-5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#070709] transition hover:bg-[#a78bfa]">Elegir mi señal <Icon name="arrowRight" size={13} /></Link>
                <a href={whatsappLink("support")} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center gap-2 border border-white/20 px-5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#e8e6ea]/70 transition hover:border-[#a78bfa] hover:text-[#a78bfa]">Hablar con soporte</a>
              </div>
            </section>
          </main>

          <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#070709]/95 backdrop-blur-xl lg:hidden" aria-label="Navegación móvil">
            <div className="grid grid-cols-4">
              {[
                { href: "/", label: "Inicio", icon: "home" as IconName },
                { href: "/pedido", label: "Pedidos", icon: "package" as IconName },
                { href: "/combos", label: "Club", icon: "sparkles" as IconName },
                { href: "/contacto", label: "Perfil", icon: "users" as IconName },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link key={item.label} href={item.href} className={`flex h-14 flex-col items-center justify-center gap-1 ${active ? "text-[#a78bfa]" : "text-[#e8e6ea]/40"}`}>
                    <Icon name={item.icon} size={17} />
                    <span className="font-mono text-[0.46rem] uppercase tracking-[0.12em]">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
