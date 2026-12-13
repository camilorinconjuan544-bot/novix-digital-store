import type { Metadata } from "next";
import Link from "next/link";
import { PreviewShell } from "@/components/preview-a/PreviewShell";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Mockup A — Confianza editorial",
  robots: { index: false, follow: false },
};

const PAGES = [
  {
    href: "/preview/direccion-a/home",
    title: "Home",
    text: "Hero producto-primero, planes y prueba de seguimiento.",
  },
  {
    href: "/preview/direccion-a/catalogo",
    title: "Catálogo",
    text: "Filtros arriba, cards limpias y precios claros.",
  },
  {
    href: "/preview/direccion-a/producto/netflix",
    title: "Ficha de producto",
    text: "Precio honesto, qué incluye y cómo se activa.",
  },
];

const RULES = [
  "Un solo acento: ácido.",
  "Titulares en sentence case, no todo mayúsculas.",
  "Producto primero; NØVA como guía.",
  "Sin badges de escasez ni descuentos falsos.",
  "Precio estimado declarado, sin tachado falso.",
  "Prueba real: folio, estados y medios de pago.",
];

export default function DireccionAPage() {
  return (
    <PreviewShell>
      <main className="mx-auto max-w-6xl px-5 py-14">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#7C7887]">
          Mockup · Dirección A
        </p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
          Confianza editorial.
        </h1>
        <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-[#A8A4B0]">
          Producto primero, un solo acento, sentence case, menos badges y prueba real.
          Es un mockup con datos de ejemplo; no toca las páginas de producción.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group border border-[#26262C] bg-[#101013] p-6 transition hover:border-[#3A3A42]"
            >
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#7C7887]">
                Ver mockup
              </p>
              <h2 className="mt-3 text-[1.25rem] font-bold text-[#F2EFE8]">{page.title}</h2>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-[#9B97A3]">{page.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[#B7FF00]">
                Abrir <Icon name="arrowRight" size={14} />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-12 border-t border-[#26262C] pt-6">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#7C7887]">
            Reglas de la dirección
          </p>
          <ul className="mt-4 grid gap-3 text-[0.85rem] text-[#A8A4B0] sm:grid-cols-2">
            {RULES.map((rule) => (
              <li key={rule} className="flex gap-2">
                <Icon name="check" size={14} className="mt-0.5 shrink-0 text-[#B7FF00]" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </PreviewShell>
  );
}
