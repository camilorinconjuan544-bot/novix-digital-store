import type { Metadata } from "next";
import Link from "next/link";
import { MascotNova } from "@/components/brand/MascotNova";

export const metadata: Metadata = {
  title: "NØVA — turnaround",
  robots: { index: false, follow: false },
};

const VIEWS = [
  { label: "Frente", rotate: 0, back: false },
  { label: "3/4", rotate: -18, back: false },
  { label: "Perfil", rotate: -55, back: false },
  { label: "Espalda", rotate: 0, back: true },
] as const;

export default function TurnaroundPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-10 text-bone">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
              NØVA · Turnaround
            </p>
            <h1 className="display mt-2 text-3xl">Frente, 3/4, perfil y espalda</h1>
            <p className="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-bone/50">
              Vistas de trabajo para modelado y producción. La espalda lleva la Ø grande y el
              wordmark; el frente mantiene el control y el bolso.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            <Link href="/preview/concepto-a" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Concepto A
            </Link>
            <Link href="/preview/poses" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Poses
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VIEWS.map((v) => (
            <article key={v.label} className="border border-line bg-surface p-3">
              <div className="flex h-[360px] items-center justify-center overflow-hidden rounded-xl bg-[#0A0810]">
                <div
                  style={{
                    transform: v.rotate ? `perspective(1400px) rotateY(${v.rotate}deg)` : undefined,
                  }}
                >
                  <MascotNova
                    reduced
                    back={v.back}
                    className="block h-[330px] w-[250px]"
                  />
                </div>
              </div>
              <p className="mt-3 text-center font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">
                {v.label}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[0.72rem] leading-relaxed text-bone/40">
          Las vistas 3/4 y perfil usan una aproximación vectorial con perspectiva; el turnaround
          final se entrega en 3D o ilustración pintada, con la misma anatomía y props.
        </p>
      </div>
    </main>
  );
}
