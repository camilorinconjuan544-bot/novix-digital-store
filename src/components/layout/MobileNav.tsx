"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useCart } from "@/components/shop/CartProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

const ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Inicio", icon: "home" },
  { href: "/catalogo", label: "Catálogo", icon: "grid" },
  { href: "/combos", label: "Combos", icon: "gift" },
];

export function MobileNav() {
  const pathname = usePathname();
  const { totals, openCart, hydrated } = useCart();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[65] border-t border-line bg-void/95 backdrop-blur-xl md:hidden"
      aria-label="Navegación rápida"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-4">
        {ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex h-14 flex-col items-center justify-center gap-1 transition",
                active ? "text-electric" : "text-bone/45",
              )}
            >
              <Icon name={item.icon} size={18} />
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em]">
                {item.label}
              </span>
            </Link>
          );
        })}
        <button
          onClick={openCart}
          className="relative flex h-14 flex-col items-center justify-center gap-1 text-bone/45 transition hover:text-electric"
        >
          <Icon name="cart" size={18} />
          <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em]">Carrito</span>
          {hydrated && totals.count > 0 && (
            <span className="absolute right-[22%] top-2 flex h-4 min-w-4 items-center justify-center bg-acid px-1 font-mono text-[0.55rem] font-bold text-bone">
              {totals.count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}

export function WhatsAppFab() {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const timer = window.setTimeout(() => setExpanded(true), 4000);
    const hide = window.setTimeout(() => setExpanded(false), 11000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(hide);
    };
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={whatsappLink("support")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { source: "fab" })}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="fixed bottom-[4.6rem] right-4 z-[66] flex items-center gap-3 md:bottom-6 md:right-6"
      aria-label="Escribir a NØVIX por WhatsApp"
    >
      <span
        className={clsx(
          "chamfer-sm hidden items-center border border-acid/30 bg-surface/95 px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone shadow-lg transition-all duration-300 sm:flex",
          expanded ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0",
        )}
      >
        ¿Dudas? Escríbenos
      </span>
      <span className="relative flex h-13 w-13 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/25" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#062B14] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.8)]">
          <Icon name="whatsapp" size={24} />
        </span>
      </span>
    </a>
  );
}
