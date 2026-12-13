import Link from "next/link";
import { DM_Sans, Fraunces } from "next/font/google";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { PreviewLock } from "@/components/preview-a/PreviewLock";
import { CONTACT_EMAIL } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-editorial", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

const NAV = [
  { href: "/preview/editorial/catalogo", label: "Planes" },
  { href: "/preview/editorial/catalogo", label: "Streaming" },
  { href: "/preview/editorial/catalogo", label: "Música" },
  { href: "/preview/editorial/catalogo", label: "Anime" },
  { href: "/combos", label: "Combos" },
];

export function EditorialShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${fraunces.variable} ${dmSans.variable} ed fixed inset-0 z-[200] overflow-y-auto overscroll-contain`}
    >
      <PreviewLock />

      <div className="border-b border-[#D9D0C1] bg-[#F4EFE6]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-5 py-2 text-[0.68rem] text-[#6F675C]">
          <span className="sm:hidden">Suscripciones digitales · Colombia</span>
          <span className="hidden sm:inline">Suscripciones digitales en Colombia · Atención por WhatsApp</span>
          <div className="hidden gap-3 sm:flex">
            <Link href="/preview/editorial/home" className="transition hover:text-[#171412]">Home</Link>
            <Link href="/preview/editorial/catalogo" className="transition hover:text-[#171412]">Catálogo</Link>
            <Link href="/preview/editorial/producto/netflix" className="transition hover:text-[#171412]">Ficha</Link>
            <Link href="/preview/editorial" className="transition hover:text-[#171412]">Volver</Link>
          </div>
        </div>
      </div>

      <header className="border-b border-[#D9D0C1] bg-[#F4EFE6]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-5">
          <Link href="/preview/editorial/home" aria-label="NØVIX, inicio">
            <Logo variant="horizontal" subtitle={false} />
          </Link>
          <nav className="hidden items-center gap-7 text-[0.82rem] text-[#6F675C] lg:flex">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} className="transition hover:text-[#171412]">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/pedido"
              className="hidden text-[0.8rem] text-[#6F675C] underline decoration-[#D9D0C1] underline-offset-4 transition hover:text-[#171412] sm:block"
            >
              Consultar pedido
            </Link>
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 bg-[#1D3FE8] px-4 text-[0.8rem] font-semibold text-white transition hover:bg-[#1532C8]"
            >
              <Icon name="whatsapp" size={14} /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {children}

      <footer className="border-t border-[#D9D0C1] bg-[#EFE8DC]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="horizontal" subtitle={false} />
            <p className="mt-3 max-w-xs text-[0.82rem] leading-relaxed text-[#6F675C]">
              Suscripciones digitales con activación asistida y seguimiento humano. Hecho en Colombia.
            </p>
          </div>
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Tienda</p>
            <ul className="mt-3 space-y-2 text-[0.82rem] text-[#6F675C]">
              <li><Link href="/preview/editorial/catalogo" className="hover:text-[#171412]">Planes</Link></li>
              <li><Link href="/combos" className="hover:text-[#171412]">Combos</Link></li>
              <li><Link href="/categorias" className="hover:text-[#171412]">Categorías</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Ayuda</p>
            <ul className="mt-3 space-y-2 text-[0.82rem] text-[#6F675C]">
              <li><Link href="/faq" className="hover:text-[#171412]">Preguntas frecuentes</Link></li>
              <li><Link href="/pedido" className="hover:text-[#171412]">Consultar pedido</Link></li>
              <li><Link href="/contacto" className="hover:text-[#171412]">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Contacto</p>
            <ul className="mt-3 space-y-2 text-[0.82rem] text-[#6F675C]">
              <li>
                <a href={whatsappLink("support")} target="_blank" rel="noopener noreferrer" className="hover:text-[#171412]">
                  WhatsApp
                </a>
              </li>
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#171412]">{CONTACT_EMAIL}</a></li>
              <li><Link href="/terminos" className="hover:text-[#171412]">Términos</Link></li>
              <li><Link href="/privacidad" className="hover:text-[#171412]">Privacidad</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#D9D0C1]">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-[0.62rem] uppercase tracking-[0.14em] text-[#8A8175]">
            <span>NØVIX DIGITAL STORE · Colombia</span>
            <span>Mockup · Dirección B</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
