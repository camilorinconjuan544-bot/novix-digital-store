import type { Metadata } from "next";
import Link from "next/link";
import { EditorialShell } from "@/components/editorial/EditorialShell";

export const metadata: Metadata = {
  title: "Dirección B — Editorial clara",
  robots: { index: false, follow: false },
};

const RULES = [
  {
    title: "Papel, no neón",
    text: "Fondo cálido, tinta y un solo acento cobalto. Sin glows, gradientes ni marcos de videojuego.",
  },
  {
    title: "Serif con carácter",
    text: "Fraunces para titulares, DM Sans para leer. Sentence case; el mono solo para folios y datos.",
  },
  {
    title: "Producto primero",
    text: "Portadas, precios y condiciones. La mascota sale del hero y queda como apoyo puntual.",
  },
  {
    title: "Menos tarjetas",
    text: "Lista editorial con reglas y aire, en vez de una cuadrícula de tarjetas idénticas.",
  },
  {
    title: "Prueba real",
    text: "Folio, estados, medios de pago y tiempos de respuesta. Menos promesas, más operación visible.",
  },
  {
    title: "Copy específico",
    text: "Nada de “sin límites” o “experiencia única”. Qué incluye, cuánto tarda y qué no hacemos.",
  },
];

export default function EditorialLanding() {
  return (
    <EditorialShell>
      <main className="mx-auto max-w-[1200px] px-5 py-16">
        <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Mockup · Dirección B</p>
        <h1 className="ed-serif mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#171412]">
          Editorial clara, sin el ruido de una plantilla.
        </h1>
        <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-[#6F675C]">
          Papel cálido, tinta y un solo acento cobalto. Serif editorial para los titulares, sans limpia para
          leer, producto primero y prueba real. La tienda se siente hecha por personas, no generada.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {[
            { href: "/preview/editorial/home", label: "Ver home" },
            { href: "/preview/editorial/catalogo", label: "Ver catálogo" },
            { href: "/preview/editorial/producto/netflix", label: "Ver ficha" },
          ].map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                index === 0
                  ? "inline-flex h-11 items-center bg-[#1D3FE8] px-5 text-[0.82rem] font-semibold text-white transition hover:bg-[#1532C8]"
                  : "inline-flex h-11 items-center border border-[#171412]/20 px-5 text-[0.82rem] font-semibold text-[#171412] transition hover:border-[#171412]/50"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-10 border-t border-[#D9D0C1] pt-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#8A8175]">Sistema</p>
            <h2 className="ed-serif mt-2 text-[2rem] font-semibold tracking-[-0.03em] text-[#171412]">
              Qué cambia de raíz.
            </h2>
            <p className="mt-3 max-w-sm text-[0.88rem] leading-relaxed text-[#6F675C]">
              No es un retoque de colores. Cambia la tipografía, la jerarquía, la densidad, el tono y la forma
              de mostrar el catálogo.
            </p>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2">
            {RULES.map((rule, index) => (
              <li key={rule.title} className="border-t border-[#171412]/20 pt-4">
                <span className="ed-serif text-[1.1rem] text-[#1D3FE8]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[0.95rem] font-semibold text-[#171412]">{rule.title}</h3>
                <p className="mt-1 text-[0.85rem] leading-relaxed text-[#6F675C]">{rule.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </main>
    </EditorialShell>
  );
}
