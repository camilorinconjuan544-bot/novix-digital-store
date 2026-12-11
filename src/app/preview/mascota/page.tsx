import type { Metadata } from "next";
import Link from "next/link";
import { MascotNova } from "@/components/brand/MascotNova";

export const metadata: Metadata = {
  title: "NØVA — mascota oficial de NØVIX",
  robots: { index: false, follow: false },
};

export default function MascotaPreviewPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-10 text-bone">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
              NØVA · Mascota oficial
            </p>
            <h1 className="display mt-2 text-3xl">Tu copiloto digital</h1>
          </div>
          <div className="flex gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            <Link href="/preview/hero?v=e" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Ver en el hero
            </Link>
            <Link href="/" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Volver al sitio
            </Link>
          </div>
        </div>

        <div className="relative mt-6 overflow-hidden rounded-2xl border border-line bg-[#0A0810]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_35%,rgba(160,32,240,0.22),transparent_65%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_80%,rgba(0,217,255,0.10),transparent_60%)]" />
          <MascotNova
            label="NØVA, mascota oficial de NØVIX"
            className="relative mx-auto block h-[620px] w-full max-w-[560px]"
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { title: "La Ø de NØVIX", text: "En la frente, el pecho y el audífono derecho: la mascota es el logo." },
            { title: "Tres pilares", text: "Audífonos (música), botón de play (streaming) y nota musical (contenido)." },
            { title: "Con vida", text: "Respira, parpadea, mueve la cola, saluda y el emblema pulsa." },
          ].map((item) => (
            <div key={item.title} className="border border-line bg-surface p-4">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">{item.title}</p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-bone/55">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
