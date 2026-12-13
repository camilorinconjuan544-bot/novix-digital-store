import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function PreviewFooter() {
  return (
    <footer className="border-t border-[#26262C] bg-[#0C0C0F]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="horizontal" subtitle={false} />
          <p className="mt-3 max-w-xs text-[0.8rem] leading-relaxed text-[#7C7887]">
            Suscripciones digitales con activación asistida y seguimiento humano.
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#6F6B78]">Tienda</p>
          <div className="mt-3 flex flex-col gap-2 text-[0.82rem] text-[#A8A4B0]">
            <Link href="/preview/direccion-a/catalogo" className="transition hover:text-[#B7FF00]">
              Planes
            </Link>
            <Link href="/combos" className="transition hover:text-[#B7FF00]">
              Combos
            </Link>
            <Link href="/preview/direccion-a/catalogo" className="transition hover:text-[#B7FF00]">
              Categorías
            </Link>
          </div>
        </div>
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#6F6B78]">Ayuda</p>
          <div className="mt-3 flex flex-col gap-2 text-[0.82rem] text-[#A8A4B0]">
            <Link href="/faq" className="transition hover:text-[#B7FF00]">
              Preguntas frecuentes
            </Link>
            <Link href="/pedido" className="transition hover:text-[#B7FF00]">
              Consultar pedido
            </Link>
            <Link href="/contacto" className="transition hover:text-[#B7FF00]">
              Contacto
            </Link>
          </div>
        </div>
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#6F6B78]">Legal</p>
          <div className="mt-3 flex flex-col gap-2 text-[0.82rem] text-[#A8A4B0]">
            <Link href="/terminos" className="transition hover:text-[#B7FF00]">
              Términos
            </Link>
            <Link href="/privacidad" className="transition hover:text-[#B7FF00]">
              Privacidad
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#1C1C21]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#5E5A66]">
          <span>NØVIX DIGITAL STORE · Colombia</span>
          <span>Mockup · Dirección A</span>
        </div>
      </div>
    </footer>
  );
}
