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
      <div className="relative z-40 border-b border-line/70 bg-surface">
        <div className="container-nx flex h-9 items-center justify-between gap-4">
          <p className="flex min-w-0 items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-bone/45">
            <span className="pulse-dot h-1.5 w-1.5 shrink-0 bg-electric" />
            <span className="truncate whitespace-nowrap">Atención personalizada</span>
            <span className="hidden whitespace-nowrap sm:inline">· Condiciones claras</span>
          </p>
          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { source: "topbar" })}
            className="hidden items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-bone/55 transition hover:text-electric sm:flex"
          >
            <Icon name="whatsapp" size={12} />
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>

      <header
        className={clsx(
          "sticky top-0 z-50 border-b transition-all duration-500",
          scrolled ? "border-line bg-void/95 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="container-nx flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label="NØVIX Digital Store — inicio" className="shrink-0">
            <Logo variant="horizontal" className="text-bone" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "relative px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] transition",
                    active ? "text-electric" : "text-bone/60 hover:text-electric",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-electric"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { source: "header" })}
              className="hidden h-10 w-10 items-center justify-center border border-line text-bone/60 transition hover:border-electric/50 hover:text-electric md:flex"
              aria-label="Contactar por WhatsApp"
            >
              <Icon name="whatsapp" size={17} />
            </a>
            <button
              onClick={openCart}
              className="group relative flex h-10 items-center gap-2 border border-line px-3 text-bone/80 transition hover:border-electric/50 hover:text-electric"
              aria-label={`Abrir carrito, ${totals.count} artículos`}
            >
              <Icon name="cart" size={17} />
              <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.16em] sm:inline">
                Carrito
              </span>
              {hydrated && totals.count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-acid px-1 font-mono text-[0.6rem] font-bold text-bone">
                  {totals.count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center border border-line text-bone/80 transition hover:border-electric/50 hover:text-electric lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
            >
              <Icon name="menu" size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-void lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-[68px] items-center justify-between border-b border-line px-5">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                <Logo variant="horizontal" />
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-line text-bone"
                aria-label="Cerrar menú"
              >
                <Icon name="close" size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-8">
              <p className="eyebrow mb-4 text-bone/35">Navegación</p>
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
                      className="flex items-center justify-between border-b border-line/70 py-4"
                    >
                      <span className="display text-3xl text-bone">{link.label}</span>
                      <Icon name="arrowUpRight" size={18} className="text-bone/30" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <p className="eyebrow mb-3 mt-8 text-bone/35">Información</p>
              <div className="grid grid-cols-1 gap-1">
                {SECONDARY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-bone/55"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/admin"
                  className="py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-bone/30"
                >
                  Acceso administración
                </Link>
              </div>
            </div>
            <div className="border-t border-line px-5 py-5">
              <a
                href={whatsappLink("support")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { source: "mobile_menu" })}
                className="chamfer-sm flex h-12 items-center justify-center gap-3 bg-electric font-semibold uppercase tracking-[0.16em] text-white"
              >
                <Icon name="whatsapp" size={18} />
                Escríbenos por WhatsApp
              </a>
              <div className="mt-4 flex items-center justify-center gap-2 text-bone/25">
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
