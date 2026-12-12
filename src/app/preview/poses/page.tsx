import type { Metadata } from "next";
import Link from "next/link";
import { MascotNova } from "@/components/brand/MascotNova";

export const metadata: Metadata = {
  title: "NØVA — poses",
  robots: { index: false, follow: false },
};

const POSES = [
  { key: "hero", label: "Hero", desc: "Presente, con el control holográfico." },
  { key: "wave", label: "Bienvenida", desc: "Saludo con la mano libre." },
  { key: "point", label: "Señal", desc: "Apunta al producto o al CTA." },
  { key: "loading", label: "Cargando", desc: "Anillo holográfico girando." },
  { key: "support", label: "Guardián", desc: "Escudo Ø para soporte y pagos." },
  { key: "404", label: "404", desc: "Se encoge de hombros; la señal se perdió." },
  { key: "promo", label: "Promo", desc: "Bolsa y etiqueta de oferta." },
] as const;

export default function PosesPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-10 text-bone">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
              NØVA · Poses base
            </p>
            <h1 className="display mt-2 text-3xl">Un personaje, siete acciones</h1>
            <p className="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-bone/50">
              Poses vectoriales de trabajo para hero, bienvenida, producto, carga, soporte,
              404 y promo. El rig final se produce en el render 3D.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            <Link href="/preview/concepto-a" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Concepto A
            </Link>
            <Link href="/preview/turnaround" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Turnaround
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POSES.map((p) => (
            <article key={p.key} className="border border-line bg-surface p-4">
              <div className="relative overflow-hidden rounded-xl bg-[#0A0810]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_40%,rgba(255,46,154,0.14),transparent_70%)]" />
                <MascotNova
                  pose={p.key}
                  className="relative mx-auto block h-[340px] w-full max-w-[250px]"
                />
              </div>
              <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">
                {p.label}
              </p>
              <p className="mt-1 text-[0.75rem] leading-relaxed text-bone/50">{p.desc}</p>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[0.72rem] leading-relaxed text-bone/40">
          Las poses comparten anatomía, props y paleta. Cambia el brazo, el escudo o el anillo
          según el contexto; la Ø del ojo derecho nunca se mueve.
        </p>
      </div>
    </main>
  );
}
