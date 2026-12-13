import type { Metadata } from "next";
import Link from "next/link";
import { TrustSeals } from "@/components/trust/TrustSeals";

export const metadata: Metadata = {
  title: "NØVIX — confianza compacta",
  robots: { index: false, follow: false },
};

export default function CompactTrustPage() {
  return (
    <main className="min-h-screen bg-void text-bone">
      <div className="mx-auto max-w-5xl px-5 py-10 md:py-14">
        <header className="border-b border-line pb-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
            NØVIX · Confianza
          </p>
          <h1 className="display mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] leading-none">
            Sellos con evidencia, versión corta
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-bone/55">
            La misma prueba de la opción 4, en una sola banda: sin titular grande, sin tarjetas
            altas y sin fila extra de botones.
          </p>
        </header>
        <section className="mt-8">
          <TrustSeals />
        </section>
        <div className="mt-6 flex flex-wrap gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
          <Link
            href="/preview/confianza"
            className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid"
          >
            Ver las cuatro opciones
          </Link>
          <Link
            href="/"
            className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid"
          >
            Volver a la home
          </Link>
        </div>
      </div>
    </main>
  );
}
