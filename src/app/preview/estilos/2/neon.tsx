import Link from "next/link";
import type { ReactNode } from "react";
import { NAV, PRODUCTS } from "../data";

const LINKS = [
  { label: "Planes", href: "/preview/estilos/2#planes" },
  { label: "Catálogo", href: "/preview/estilos/2/catalogo" },
  { label: "Cómo funciona", href: "/preview/estilos/2#planes" },
  { label: "Marca", href: "/preview/estilos/2#marca" },
  { label: "Preguntas", href: "/preview/estilos/2/catalogo#faq" },
];

export function NeonStatusBar() {
  return (
    <div className="border-b border-white/10 bg-[#0A0A0A]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-2 text-[0.44rem] uppercase tracking-[0.16em] text-white/35 lg:px-8">
        <span className="flex items-center gap-2">
          <span className="est-pulse h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
          Signal: online
        </span>
        <span className="hidden sm:block">Node: BOG-01</span>
        <span className="hidden sm:block">Latency: 0ms</span>
        <span>User: human</span>
      </div>
    </div>
  );
}

export function NeonHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06060A]/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 lg:px-8">
        <Link href="/preview/estilos/2" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-[#00E5FF]/50 font-mono text-xs text-[#00E5FF]">
            Ø
          </span>
          <span className="font-display text-[1.45rem] leading-none tracking-[-0.01em]">
            N<span className="text-[#00E5FF]">Ø</span>VIX
          </span>
          <span className="hidden items-end gap-0.5 sm:flex">
            <span className="h-3 w-0.5 bg-[#00E5FF]" />
            <span className="h-5 w-0.5 bg-[#D8FF3E]" />
            <span className="h-2 w-0.5 bg-[#FF2E8B]" />
          </span>
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`font-mono text-[0.52rem] uppercase tracking-[0.14em] transition hover:text-[#00E5FF] ${
                active === link.label ? "text-[#00E5FF]" : "text-white/55"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/preview/estilos"
            className="hidden font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/30 transition hover:text-white lg:block"
          >
            ← Direcciones
          </Link>
          <a
            href="#"
            className="bg-[#00E5FF] px-4 py-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#06060A] transition hover:bg-[#D8FF3E]"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

export function NeonTicker() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#0B0B12] py-3">
      <div className="est-marquee flex w-max items-center gap-8 font-display text-[0.9rem] uppercase tracking-[0.04em] text-white/70">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center gap-8">
            {PRODUCTS.map((product, index) => (
              <span key={`${half}-${product.name}`} className="flex items-center gap-8">
                <span
                  className={
                    index % 3 === 0 ? "text-[#00E5FF]" : index % 3 === 1 ? "text-[#D8FF3E]" : "text-[#FF2E8B]"
                  }
                >
                  {product.name}
                </span>
                <span className="text-white/25">{"//"}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function NeonFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#06060A]">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-[1.3rem] uppercase leading-none">
              N<span className="text-[#00E5FF]">Ø</span>VIX
            </span>
            <span className="est-blink h-4 w-1 bg-[#00E5FF]" />
          </div>
          <p className="mt-3 max-w-xs font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.08em] text-white/40">
            Entretenimiento con señal humana. Curado, activado y acompañado por personas.
          </p>
          <Link
            href="/preview/estilos"
            className="mt-4 inline-block font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/30 transition hover:text-[#00E5FF]"
          >
            ← Volver a las 4 direcciones
          </Link>
        </div>
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#00E5FF]">Tienda</p>
          <div className="mt-3 space-y-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/50">
            {NAV.slice(0, 3).map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#00E5FF]">Contacto</p>
          <div className="mt-3 space-y-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/50">
            <p>WhatsApp</p>
            <p>hola@novix.co</p>
            <p>Bogotá, Colombia</p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4">
          <p className="font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.08em] text-white/45">
            “La señal llega. Tú eliges qué ver.”
          </p>
          <p className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/30">
            © 2026 NØVIX · Edición 02
          </p>
        </div>
      </div>
    </footer>
  );
}

export function NeonPage({ children }: { children: ReactNode }) {
  return (
    <main className="est-grid min-h-screen overflow-x-hidden bg-[#06060A] font-sans text-[#F2F2F2]">
      {children}
    </main>
  );
}
