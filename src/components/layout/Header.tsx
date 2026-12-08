"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { Isotope } from "@/components/brand/Logo";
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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, setMenuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="nx-topbar">
        <div className="container-nx flex h-10 items-center justify-between gap-4">
          <p className="flex min-w-0 items-center gap-3">
            <span className="flex min-w-0 items-center gap-2">
              <span className="nx-dot shrink-0" aria-hidden="true" />
              <span className="nx-topbar-text truncate whitespace-nowrap">
                Atención personalizada
              </span>
            </span>
            <span className="hidden items-center gap-2 sm:flex">
              <span className="nx-dot shrink-0" aria-hidden="true" />
              <span className="nx-topbar-text whitespace-nowrap">Condiciones claras</span>
            </span>
          </p>
          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { source: "topbar" })}
            className="nx-topbar-link flex shrink-0 items-center gap-2"
          >
            <Icon name="whatsapp" size={14} />
            <span className="hidden whitespace-nowrap sm:inline">Escríbenos por WhatsApp</span>
            <span className="sr-only sm:hidden">Escríbenos por WhatsApp</span>
          </a>
        </div>
      </div>

      <header
        className={clsx(
          "nx-navbar sticky top-0 z-50",
          scrolled && "shadow-[0_20px_40px_-30px_rgba(0,0,0,0.95)]",
        )}
      >
        <div className="container-nx flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="NØVIX Digital Store — inicio"
            className="flex shrink-0 items-center gap-3"
          >
            <Isotope className="nx-isotope h-9 w-9 shrink-0 text-white" />
            <span className="flex flex-col gap-[5px]">
              <span className="nx-wordmark">NØVIX</span>
              <span className="nx-wordmark-sub">DIGITAL STORE</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-active={isActive(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className="nx-nav-link py-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { source: "header" })}
              aria-label="Contactar por WhatsApp"
              className="nx-icon-btn hidden md:inline-flex"
            >
              <Icon name="whatsapp" size={18} />
            </a>

            <button
              onClick={openCart}
              className="nx-cart"
              aria-label={`Abrir carrito, ${totals.count} artículos`}
            >
              <Icon name="cart" size={18} />
              <span className="hidden sm:inline">Carrito</span>
              {hydrated && totals.count > 0 && (
                <span className="nx-cart-badge">{totals.count}</span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="nx-icon-btn lg:hidden"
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
            className="nx-menu fixed inset-0 z-[70] flex flex-col lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-[72px] items-center justify-between border-b border-white/[0.06] px-5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <Isotope className="nx-isotope h-8 w-8 text-white" />
                <span className="flex flex-col gap-[5px]">
                  <span className="nx-wordmark">NØVIX</span>
                  <span className="nx-wordmark-sub">DIGITAL STORE</span>
                </span>
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="nx-icon-btn"
                aria-label="Cerrar menú"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-8">
              <p className="nx-topbar-text mb-4 text-white/35">Navegación</p>
              <nav className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + index * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      data-active={isActive(link.href)}
                      className="nx-menu-link flex items-center justify-between border-b border-white/[0.06] py-4"
                    >
                      {link.label}
                      <Icon name="chevronRight" size={16} className="text-white/25" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <p className="nx-topbar-text mb-3 mt-8 text-white/35">Información</p>
              <div className="grid grid-cols-1 gap-1">
                {SECONDARY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="nx-topbar-link py-2"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="nx-topbar-link py-2 text-white/30"
                >
                  Acceso administración
                </Link>
              </div>
            </div>

            <div className="border-t border-white/[0.06] px-5 py-5">
              <a
                href={whatsappLink("support")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { source: "mobile_menu" })}
                className="nx-cart w-full justify-center"
              >
                <Icon name="whatsapp" size={18} />
                Escríbenos por WhatsApp
              </a>
              <p className="nx-wordmark-sub mt-4 text-center text-white/25">
                Tu entretenimiento. Sin límites.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
