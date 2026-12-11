import type { Metadata } from "next";
import Link from "next/link";
import { MascotNova } from "@/components/brand/MascotNova";

export const metadata: Metadata = {
  title: "NØVA — conceptos base",
  robots: { index: false, follow: false },
};

const CONCEPTS = [
  {
    id: "A",
    name: "Mensajero de la Señal",
    role: "Reparte streams, música, anime y servicios digitales.",
    personality: "Ágil, seguro, servicial.",
    prop: "Bolso cruzado + control holográfico.",
    palette: ["#FF2E9A", "#00D9FF", "#B7FF00"],
    status: "Base actual",
  },
  {
    id: "B",
    name: "Guardián del Stream",
    role: "Protege la señal y garantiza entregas seguras.",
    personality: "Calmado, protector, sabio.",
    prop: "Bastón de señal + cola-antena.",
    palette: ["#A020F0", "#B7FF00", "#00D9FF"],
    status: "Alternativa",
  },
  {
    id: "C",
    name: "DJ de la Noche",
    role: "Cura el vibe: música, playlists y lanzamientos.",
    personality: "Juguetón, cool, social.",
    prop: "Audífonos + vinilo holográfico.",
    palette: ["#FF2E9A", "#A020F0", "#00D9FF"],
    status: "Alternativa",
  },
];

const PALETTE = [
  { name: "Magenta dueño", hex: "#FF2E9A" },
  { name: "Cian", hex: "#00D9FF" },
  { name: "Ácido", hex: "#B7FF00" },
  { name: "Crema", hex: "#FFF3E0" },
  { name: "Morado noche", hex: "#1A1024" },
];

export default function ConceptosPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-10 text-bone">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
              NØVA · Conceptos base
            </p>
            <h1 className="display mt-2 text-3xl">Una mascota, tres modos</h1>
          </div>
          <div className="flex gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            <Link href="/preview/mascota" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Ver mascota
            </Link>
            <Link href="/preview/hero?v=e" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Ver en el hero
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-[#0A0810]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_35%,rgba(255,46,154,0.18),transparent_65%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_80%,rgba(0,217,255,0.10),transparent_60%)]" />
            <MascotNova
              label="NØVA, concepto A: mensajero de la señal"
              className="relative mx-auto block h-[560px] w-full max-w-[520px]"
            />
          </div>

          <div className="flex flex-col gap-3">
            {CONCEPTS.map((c) => (
              <article key={c.id} className="border border-line bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-bone/40">
                      Concepto {c.id}
                    </p>
                    <h2 className="display mt-1 text-lg">{c.name}</h2>
                  </div>
                  <span className="border border-acid/40 px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-acid">
                    {c.status}
                  </span>
                </div>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-bone/55">{c.role}</p>
                <p className="mt-1 text-[0.7rem] leading-relaxed text-bone/40">
                  {c.personality} · {c.prop}
                </p>
                <div className="mt-3 flex gap-1.5">
                  {c.palette.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-8 border border-white/10"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 border border-line bg-surface p-4">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">
            Paleta de marca
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {PALETTE.map((c) => (
              <div key={c.hex} className="border border-line">
                <div className="h-14" style={{ backgroundColor: c.hex }} />
                <div className="px-2 py-2">
                  <p className="text-[0.6rem] text-bone/70">{c.name}</p>
                  <p className="font-mono text-[0.5rem] text-bone/40">{c.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[0.72rem] leading-relaxed text-bone/40">
          El brief completo, los tres conceptos y el moodboard están en{" "}
          <span className="text-bone/60">docs/nova-brief.md</span>,{" "}
          <span className="text-bone/60">docs/nova-concepts.md</span> y{" "}
          <span className="text-bone/60">docs/nova-moodboard.md</span>.
        </p>
      </div>
    </main>
  );
}
