"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { clsx } from "clsx";
import { Logo } from "@/components/brand/Logo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { logoutAction } from "@/app/admin/actions";

const NAV: { href: string; label: string; icon: IconName; ownerOnly?: boolean }[] = [
  { href: "/admin", label: "Resumen", icon: "home" },
  { href: "/admin/productos", label: "Productos", icon: "package" },
  { href: "/admin/pedidos", label: "Pedidos", icon: "cart" },
  { href: "/admin/clientes", label: "Clientes", icon: "users" },
  { href: "/admin/promociones", label: "Promociones", icon: "gift" },
  { href: "/admin/analiticas", label: "Analíticas", icon: "chart" },
  { href: "/admin/seguridad", label: "Seguridad", icon: "lock" },
  { href: "/admin/usuarios", label: "Equipo", icon: "users", ownerOnly: true },
];

export function AdminShell({
  children,
  user,
}: {
  children: ReactNode;
  user: { name: string; email: string; role: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {NAV.filter((item) => !item.ownerOnly || user.role === "owner").map((item) => {
        const active =
          item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={clsx(
              "flex items-center gap-3 border-l-2 px-3 py-2.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition",
              active
                ? "border-acid bg-acid/5 text-acid"
                : "border-transparent text-bone/50 hover:border-line hover:bg-bone/[0.03] hover:text-bone",
            )}
          >
            <Icon name={item.icon} size={15} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-void">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-[#0A0810] lg:flex">
        <div className="border-b border-line px-5 py-5">
          <Link href="/admin">
            <Logo variant="horizontal" />
          </Link>
          <p className="mt-3 font-mono text-[0.52rem] uppercase tracking-[0.2em] text-bone/25">
            Panel administrativo
          </p>
        </div>
        <div className="flex-1 overflow-y-auto px-2 py-4">{nav}</div>
        <div className="border-t border-line p-4">
          <div className="mb-3">
            <p className="truncate text-sm text-bone">{user.name}</p>
            <p className="truncate font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/30">
              {user.role} · {user.email}
            </p>
          </div>
          <Link
            href="/"
            className="mb-2 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/40 transition hover:text-bone"
          >
            <Icon name="external" size={13} />
            Ver tienda
          </Link>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-2 border border-line px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/50 transition hover:border-red-500/40 hover:text-red-300">
              <Icon name="logout" size={13} />
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-void/95 px-4 backdrop-blur lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center border border-line text-bone/70 lg:hidden"
              aria-label="Abrir menú"
            >
              <Icon name={open ? "close" : "menu"} size={16} />
            </button>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-bone/35">
              NØVIX / Administración
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/40 transition hover:text-acid"
            >
              Ver tienda
            </Link>
            <form action={logoutAction}>
              <button
                className="flex h-9 w-9 items-center justify-center border border-line text-bone/50 transition hover:border-red-500/40 hover:text-red-300"
                aria-label="Cerrar sesión"
              >
                <Icon name="logout" size={15} />
              </button>
            </form>
          </div>
        </header>

        {open && (
          <div className="border-b border-line bg-[#0A0810] p-3 lg:hidden">{nav}</div>
        )}

        <main className="px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
