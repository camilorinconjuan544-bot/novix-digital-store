import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";

const NAV = [
  { href: "/preview/direccion-a/catalogo", label: "Planes" },
  { href: "/preview/direccion-a/catalogo", label: "Streaming" },
  { href: "/preview/direccion-a/catalogo", label: "Música" },
  { href: "/preview/direccion-a/catalogo", label: "Anime" },
  { href: "/preview/direccion-a/catalogo", label: "Digital" },
  { href: "/combos", label: "Combos" },
];

export function PreviewHeader() {
  return (
    <header className="border-b border-[#26262C]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5">
        <Link href="/preview/direccion-a/home" aria-label="NØVIX, inicio del mockup">
          <Logo variant="horizontal" subtitle={false} />
        </Link>
        <nav className="hidden items-center gap-6 text-[0.82rem] text-[#9B97A3] lg:flex">
          {NAV.map((item) => (
            <Link key={item.label} href={item.href} className="transition hover:text-[#F2EFE8]">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/pedido"
            className="hidden text-[0.82rem] text-[#9B97A3] transition hover:text-[#F2EFE8] sm:block"
          >
            Consultar pedido
          </Link>
          <Link
            href="/contacto"
            className="inline-flex h-10 items-center gap-2 bg-[#B7FF00] px-4 text-[0.8rem] font-bold text-[#08080B] transition hover:bg-[#C8FF2E]"
          >
            WhatsApp
          </Link>
          <button
            type="button"
            aria-label="Carrito"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#26262C] text-[#F2EFE8] transition hover:border-[#3A3A42]"
          >
            <Icon name="cart" size={17} />
          </button>
        </div>
      </div>
      <div className="border-t border-[#1C1C21] bg-[#0C0C0F]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-2 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#6F6B78]">
          <span>Mockup · Dirección A</span>
          <div className="flex flex-wrap gap-4">
            <Link href="/preview/direccion-a/home" className="transition hover:text-[#B7FF00]">
              Home
            </Link>
            <Link href="/preview/direccion-a/catalogo" className="transition hover:text-[#B7FF00]">
              Catálogo
            </Link>
            <Link href="/preview/direccion-a/producto/netflix" className="transition hover:text-[#B7FF00]">
              Ficha
            </Link>
            <Link href="/preview/direccion-a" className="transition hover:text-[#B7FF00]">
              Volver
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
