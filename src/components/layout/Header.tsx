"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { Isotope, Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/components/shop/CartProvider";
import { NAV_LINKS, SECONDARY_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

export function Header() {
  const pathname = usePathname();
  const { totals, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;
  const setMenuOpen = useCallback(
    (open: boolean) => setOpenPath(open ? pathname : null),
    [pathname],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={clsx(
          "sticky top-0 z-50 px-3 transition-all duration-500",
          scrolled ? "pt-2" : "pt-3",
          pathname === "/" && "bg-[#07070a]",
        )}
      >
        <div
          className={clsx(
            "relative mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-[26px] border px-3 py-2.5 backdrop-blur-xl transition-all duration-500",
            scrolled
              ? "border-white/10 bg-[#07070a]/95 shadow-[0_18px_55px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]"
              : "border-white/10 bg-[#08080c]/95 shadow-[0_24px_70px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.06)]",
          )}
        >
          <span className="pointer-events-none absolute inset-x-10 top-0 h-px brand-gradient-line opacity-70" aria-hidden />
          <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
            <Logo variant="horizontal" className="text-[#f2f4f8]" />
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "relative rounded-full px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] transition-colors",
                    active ? "text-white" : "text-white/45 hover:text-white",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active"
                      className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#ff2e8b,#7c3aed)]"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 xl:flex">
              <span className="pulse-dot h-1.5 w-1.5 bg-[#ff2e8b]" />
              <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/45">
                Señal abierta · 24/7
              </span>
            </div>

            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { source: "header" })}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-[#ff2e8b] hover:text-[#ff2e8b]"
              aria-label="Contactar por WhatsApp"
            >
              <Icon name="whatsapp" size={15} />
            </a>
            <button
              onClick={openCart}
              className="group relative flex h-9 items-center gap-2 rounded-full border border-[#ff2e8b]/25 bg-[#ff2e8b]/10 px-3 text-[#ffd1e8] transition hover:border-[#ff2e8b]/60 hover:text-white"
              aria-label={`Abrir carrito, ${totals.count} artículos`}
            >
              <Icon name="cart" size={15} />
              <span className="hidden font-mono text-[0.5rem] uppercase tracking-[0.12em] sm:inline">
                Carrito
              </span>
              {hydrated && totals.count > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff2e8b] px-1 font-mono text-[0.4rem] font-bold text-white">
                  {totals.count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/60 transition hover:border-[#ff2e8b] hover:text-[#ff2e8b] lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
            >
              <Icon name="menu" size={16} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-[#07070a] text-[#f2f4f8] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-[68px] items-center justify-between border-b border-white/10 px-5">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                <Logo variant="horizontal" className="text-[#f2f4f8]" />
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-[#f2f4f8]"
                aria-label="Cerrar menú"
              >
                <Icon name="close" size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-8">
              <p className="eyebrow mb-4 text-white/35">Navegación</p>
              <nav className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center justify-between border-b border-white/10 py-4"
                    >
                      <span className="display text-3xl text-[#f2f4f8]">{link.label}</span>
                      <Icon name="arrowUpRight" size={18} className="text-white/30" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <p className="eyebrow mb-3 mt-8 text-white/35">Información</p>
              <div className="grid grid-cols-1 gap-1">
                {SECONDARY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/55"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/admin"
                  className="py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/30"
                >
                  Acceso administración
                </Link>
              </div>
            </div>
            <div className="border-t border-white/10 px-5 py-5">
              <a
                href={whatsappLink("support")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { source: "mobile_menu" })}
                className="chamfer-sm flex h-12 items-center justify-center gap-3 brand-gradient font-semibold uppercase tracking-[0.16em] text-white"
              >
                <Icon name="whatsapp" size={18} />
                Escríbenos por WhatsApp
              </a>
              <div className="mt-4 flex items-center justify-center gap-2 text-white/25">
                <Isotope className="h-4 w-4" />
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.3em]">
                  Tu entretenimiento. Sin límites.
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
