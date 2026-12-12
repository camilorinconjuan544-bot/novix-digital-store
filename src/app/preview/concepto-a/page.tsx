import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { MascotNova } from "@/components/brand/MascotNova";

export const metadata: Metadata = {
  title: "NØVA — Concepto A · Mensajero de la Señal",
  robots: { index: false, follow: false },
};

const EXPRESSIONS = [
  { key: "smile", label: "Sonrisa" },
  { key: "neutral", label: "Neutral" },
  { key: "wink", label: "Guiño" },
  { key: "surprised", label: "Sorpresa" },
  { key: "thinking", label: "Pensativo" },
  { key: "celebrate", label: "Celebración" },
  { key: "tired", label: "Cansado" },
  { key: "smirk", label: "Pícaro" },
] as const;

function PropCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border border-line bg-surface p-4">
      <div className="flex h-28 items-center justify-center">{children}</div>
      <p className="mt-2 text-center font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">
        {title}
      </p>
    </div>
  );
}

export default function ConceptoAPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-10 text-bone">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
              NØVA · Concepto A
            </p>
            <h1 className="display mt-2 text-3xl">Mensajero de la Señal</h1>
            <p className="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-bone/50">
              Hoja de producción: expresiones, props y lockup con el wordmark. Base para
              ilustrador o estudio 3D.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            <Link href="/preview/conceptos" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Conceptos
            </Link>
            <Link href="/preview/mascota" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Mascota
            </Link>
            <Link href="/preview/poses" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Poses
            </Link>
            <Link href="/preview/turnaround" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Turnaround
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-[#0A0810]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_35%,rgba(255,46,154,0.18),transparent_65%)]" />
            <MascotNova
              label="NØVA, concepto A: mensajero de la señal"
              className="relative mx-auto block h-[560px] w-full max-w-[520px]"
            />
          </div>

          <div className="flex flex-col gap-3">
            <article className="border border-line bg-surface p-4">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-bone/40">Rol</p>
              <p className="mt-1 text-[0.85rem] leading-relaxed text-bone/70">
                Reparte streams, música, anime y servicios digitales. Su ojo derecho es una Ø
                que sintoniza la señal; el bolso y el control holográfico cuentan el oficio.
              </p>
            </article>
            <article className="border border-line bg-surface p-4">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-bone/40">Tres modos</p>
              <ul className="mt-2 space-y-1.5 text-[0.78rem] leading-relaxed text-bone/55">
                <li><span className="text-acid">Mensajero</span> · hero, checkout, entregas.</li>
                <li><span className="text-acid">Guardián</span> · soporte, seguridad, pagos.</li>
                <li><span className="text-acid">DJ</span> · música, anime, lanzamientos.</li>
              </ul>
            </article>
            <article className="border border-line bg-surface p-4">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-bone/40">Regla de marca</p>
              <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/55">
                La Ø es anatomía (ojo) y herramienta (hebilla). Nunca se repite como sticker
                en el pecho, la frente y el audífono a la vez.
              </p>
            </article>
          </div>
        </div>

        <section className="mt-8">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Expresiones</p>
              <h2 className="display mt-1 text-2xl">Ocho estados base</h2>
            </div>
            <p className="hidden max-w-xs text-right text-[0.7rem] leading-relaxed text-bone/40 sm:block">
              La Ø del ojo derecho se mantiene en todos los estados; el izquierdo y la boca
              cambian la emoción.
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXPRESSIONS.map((e) => (
              <div key={e.key} className="border border-line bg-surface p-3">
                <MascotNova
                  reduced
                  expression={e.key}
                  viewBox="110 10 240 280"
                  className="mx-auto block h-[240px] w-full max-w-[220px]"
                />
                <p className="mt-2 text-center font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">
                  {e.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Props</p>
          <h2 className="display mt-1 text-2xl">Objetos de marca</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <PropCard title="Bolso mensajero">
              <svg viewBox="0 0 120 100" className="h-24 w-28" aria-hidden="true">
                <path d="M30 30L90 30L86 86H34Z" fill="#1E1828" stroke="#4B4059" strokeWidth="2.5" />
                <path d="M30 30L90 30L88 50H32Z" fill="#2A2138" stroke="#4B4059" strokeWidth="2" />
                <path d="M30 30L90 30L88 50H32Z" fill="none" stroke="#FF2E9A" strokeWidth="1.5" opacity="0.6" />
                <path d="M36 58H84M36 70H82" stroke="#B9B3C6" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                <circle cx="60" cy="66" r="9" fill="#0D0A13" stroke="#FF2E9A" strokeWidth="2.5" />
                <path d="M55 71L65 61" stroke="#FF2E9A" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </PropCard>
            <PropCard title="Control holográfico">
              <svg viewBox="0 0 120 100" className="h-24 w-28" aria-hidden="true">
                <rect x="30" y="28" width="60" height="48" rx="12" fill="#0D0A13" stroke="#00D9FF" strokeWidth="2.5" />
                <path d="M50 42V62L68 52Z" fill="#FF2E9A" />
                <circle cx="60" cy="52" r="26" fill="none" stroke="#FF2E9A" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.6" />
                <circle cx="60" cy="52" r="34" fill="none" stroke="#00D9FF" strokeWidth="1" strokeDasharray="2 6" opacity="0.4" />
              </svg>
            </PropCard>
            <PropCard title="Audífonos">
              <svg viewBox="0 0 120 100" className="h-24 w-28" aria-hidden="true">
                <path d="M28 56C28 32 44 18 60 18C76 18 92 32 92 56" fill="none" stroke="#00D9FF" strokeWidth="5" strokeLinecap="round" />
                <rect x="18" y="52" width="18" height="28" rx="8" fill="#1E1828" stroke="#4B4059" strokeWidth="2" />
                <rect x="84" y="52" width="18" height="28" rx="8" fill="#1E1828" stroke="#4B4059" strokeWidth="2" />
                <circle cx="27" cy="66" r="4" fill="#FF2E9A" />
                <circle cx="93" cy="66" r="4" fill="#FF2E9A" />
              </svg>
            </PropCard>
            <PropCard title="Emblema Ø">
              <svg viewBox="0 0 120 100" className="h-24 w-28" aria-hidden="true">
                <circle cx="60" cy="50" r="30" fill="#0D0A13" stroke="#FF2E9A" strokeWidth="4" />
                <path d="M42 68L78 32" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" />
                <circle cx="60" cy="50" r="38" fill="none" stroke="#FF2E9A" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
              </svg>
            </PropCard>
          </div>
        </section>

        <section className="mt-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Lockup</p>
          <h2 className="display mt-1 text-2xl">Mascota + wordmark</h2>
          <div className="mt-4 flex flex-wrap items-center gap-6 border border-line bg-surface p-6">
            <MascotNova className="h-[220px] w-[170px]" />
            <div className="hidden h-20 w-px bg-line sm:block" />
            <div className="flex flex-col gap-2">
              <Logo variant="horizontal" className="text-3xl text-bone" />
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-bone/40">
                NØVA · Mensajero de la Señal
              </p>
            </div>
          </div>
        </section>

        <p className="mt-8 text-[0.72rem] leading-relaxed text-bone/40">
          Especificación completa en <span className="text-bone/60">docs/nova-brief.md</span> y{" "}
          <span className="text-bone/60">docs/nova-concepts.md</span>. Los assets finales deben
          producirse en SVG por capas + PNG 1x/2x/3x + 3D opcional.
        </p>
      </div>
    </main>
  );
}
