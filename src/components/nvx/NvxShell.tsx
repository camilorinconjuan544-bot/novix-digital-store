import Link from "next/link";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";
import { Barcode } from "./Bits";
import { NvxScroll } from "./NvxScroll";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-editorial", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

const NAV = [
  { href: "#planes", label: "Planes" },
  { href: "#ficha", label: "Ficha" },
  { href: "#como", label: "Cómo funciona" },
  { href: "#marca", label: "Marca" },
  { href: "#faq", label: "Preguntas" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#171310]/15 bg-[#F3EAD8]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-5 px-5 py-4">
        <Link href="#inicio" aria-label="NØVIX, inicio" className="flex items-center gap-3">
          <Logo variant="horizontal" subtitle={false} />
          <span className="hidden text-[0.55rem] uppercase tracking-[0.16em] text-[#8A7F6E] sm:block">
            Edición 02
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-[0.8rem] text-[#6E6559] lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#171310]">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#seguimiento"
            className="hidden text-[0.78rem] text-[#6E6559] underline decoration-[#171310]/25 underline-offset-4 transition hover:text-[#171310] sm:block"
          >
            Consultar pedido
          </a>
          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 bg-[#2440D8] px-4 text-[0.78rem] font-semibold text-white transition hover:bg-[#1B33B8]"
          >
            <Icon name="whatsapp" size={14} /> WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-[#171310]/10 lg:hidden">
        <div className="mx-auto flex max-w-[1200px] gap-5 overflow-x-auto px-5 py-2 text-[0.68rem] text-[#6E6559]">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 transition hover:text-[#171310]">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#171310] text-[#F3EAD8]">
      <div className="mx-auto max-w-[1200px] px-5 pt-14">
        <div className="grid gap-8 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-white/40">NØVIX · Colombia</p>
            <p className="ed-serif mt-2 max-w-md text-[1.8rem] leading-tight text-white">
              La señal de tu entretenimiento.
            </p>
            <p className="mt-3 max-w-sm text-[0.82rem] leading-relaxed text-white/50">
              Suscripciones digitales con activación asistida y seguimiento humano. Sin contraseñas.
            </p>
          </div>
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.16em] text-white/35">Tienda</p>
            <ul className="mt-3 space-y-2 text-[0.8rem] text-white/60">
              <li><a href="#planes" className="hover:text-white">Planes</a></li>
              <li><a href="#ficha" className="hover:text-white">Ficha</a></li>
              <li><a href="#como" className="hover:text-white">Cómo funciona</a></li>
              <li><a href="#marca" className="hover:text-white">Marca</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.16em] text-white/35">Contacto</p>
            <ul className="mt-3 space-y-2 text-[0.8rem] text-white/60">
              <li><a href={whatsappLink("support")} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a></li>
              <li><a href="#seguimiento" className="hover:text-white">Consultar pedido</a></li>
              <li><Link href="/terminos" className="hover:text-white">Términos</Link></li>
              <li><Link href="/privacidad" className="hover:text-white">Privacidad</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-6">
          <div>
            <p className="nvx-hand text-[1.4rem] text-[#F2C14E]">gracias por sintonizar</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-white/30">
              NØVIX · Edición 02 · Impreso en Colombia
            </p>
          </div>
          <Barcode className="text-white/50" />
        </div>

        <div className="flex items-end justify-between gap-4 py-8">
          <p className="font-display text-[clamp(3rem,12vw,10rem)] leading-[0.75] tracking-[-0.04em] text-white">
            NØVIX
          </p>
          <span className="mb-3 hidden h-4 w-4 rounded-full bg-[#F2C14E] sm:block" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 py-4 text-[0.6rem] uppercase tracking-[0.14em] text-white/30">
          <span>Edición 02 · Impreso en Colombia</span>
          <span>NØVIX · 2024</span>
        </div>
      </div>
    </footer>
  );
}

export function NvxShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ed fixed inset-0 z-[200]`}>
      <NvxScroll header={<Header />} footer={<Footer />}>
        {children}
      </NvxScroll>
    </div>
  );
}
