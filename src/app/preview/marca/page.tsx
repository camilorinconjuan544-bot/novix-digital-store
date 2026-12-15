import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { MascotNova } from "@/components/brand/MascotNova";

export const metadata: Metadata = {
  title: "NØVIX — sistema de marca",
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

const DOWNLOADS = [
  { href: "/brand/favicon-n.svg", label: "Favicon Shinobi" },
  { href: "/brand/isotipo.svg", label: "Isotipo Shinobi" },
  { href: "/brand/avatar-nova.svg", label: "Avatar Shinobi" },
];

export default function MarcaPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-10 text-bone">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
              NØVIX · Sistema de marca
            </p>
            <h1 className="display mt-2 text-3xl">Lockups, stickers y avatares</h1>
            <p className="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-bone/50">
              Reglas de uso de NØVA y del wordmark. El favicon es la N; el avatar social es
              la Ø de NØVA.
            </p>
          </div>
          <div className="flex gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            <Link href="/preview/concepto-a" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Concepto A
            </Link>
            <Link href="/preview/mascota" className="border border-line px-3 py-2 text-bone/60 transition hover:border-acid/60 hover:text-acid">
              Mascota
            </Link>
          </div>
        </div>

        <section className="mt-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Lockups</p>
          <h2 className="display mt-1 text-2xl">Tres composiciones</h2>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <div className="flex items-center gap-4 border border-line bg-surface p-5">
              <MascotNova className="h-[170px] w-[130px]" />
              <div className="h-16 w-px bg-line" />
              <Logo variant="horizontal" className="text-2xl text-bone" />
            </div>
            <div className="flex flex-col items-center gap-3 border border-line bg-surface p-5">
              <MascotNova className="h-[150px] w-[115px]" />
              <Logo variant="stacked" className="text-2xl text-bone" />
            </div>
            <div className="flex flex-col items-center justify-center gap-3 border border-line bg-surface p-5">
              <Logo variant="isotope" className="h-20 w-20 text-bone" />
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-bone/40">
                Isotipo N
              </p>
            </div>
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            <div className="flex items-center gap-4 border border-line bg-surface p-5" style={{ filter: "grayscale(1)" }}>
              <MascotNova className="h-[150px] w-[115px]" />
              <div className="h-14 w-px bg-line" />
              <Logo variant="horizontal" className="text-xl text-bone" />
            </div>
            <div className="flex items-center gap-4 border border-line bg-[#F5F3EE] p-5 text-[#0A0710]">
              <MascotNova className="h-[150px] w-[115px]" />
              <div className="h-14 w-px bg-[#0A0710]/20" />
              <Logo variant="horizontal" className="text-xl text-[#0A0710]" />
            </div>
          </div>
          <p className="mt-2 text-[0.68rem] text-bone/40">
            Monocromo para fondos difíciles; versión clara para fondos oscuros y versión oscura
            para fondos claros.
          </p>
        </section>

        <section className="mt-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Stickers</p>
          <h2 className="display mt-1 text-2xl">Ocho estados para WhatsApp</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXPRESSIONS.map((e) => (
              <div key={e.key} className="rounded-[1.6rem] border-[6px] border-white bg-white p-1 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                <div className="overflow-hidden rounded-[1.2rem] bg-[#0A0810]">
                  <MascotNova
                    reduced
                    expression={e.key}
                    viewBox="110 10 240 280"
                    className="block h-[170px] w-full"
                  />
                </div>
                <p className="mt-1 text-center font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#0A0710]">
                  {e.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Favicon y avatar</p>
          <h2 className="display mt-1 text-2xl">Cada uno en su lugar</h2>
          <div className="mt-4 flex flex-wrap items-end gap-8 border border-line bg-surface p-5">
            <div className="flex flex-col items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/favicon-n.svg" alt="Favicon NØVIX Shinobi Fox" className="h-16 w-16 rounded-xl border border-line" />
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/40">Favicon · Shinobi</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/avatar-nova.svg" alt="Avatar NØVIX Shinobi Fox" className="h-16 w-16 rounded-xl border border-line" />
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/40">Avatar · Shinobi</p>
            </div>
            <div className="flex items-end gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/avatar-nova.svg" alt="" className="h-8 w-8" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/avatar-nova.svg" alt="" className="h-6 w-6" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/avatar-nova.svg" alt="" className="h-4 w-4" />
              <p className="ml-2 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/40">32 · 24 · 16 px</p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-3 lg:grid-cols-2">
          <div className="border border-line bg-surface p-5">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Do</p>
            <ul className="mt-2 space-y-1.5 text-[0.78rem] leading-relaxed text-bone/55">
              <li>Usa el favicon N para pestañas y app.</li>
              <li>Usa el avatar Ø para redes y WhatsApp.</li>
              <li>Deja aire alrededor de la mascota.</li>
              <li>Mantén el magenta como acento dueño.</li>
            </ul>
          </div>
          <div className="border border-line bg-surface p-5">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#FF2E8B]">Don’t</p>
            <ul className="mt-2 space-y-1.5 text-[0.78rem] leading-relaxed text-bone/55">
              <li>No deformes ni recortes la mascota.</li>
              <li>No cambies el orden de la Ø y el slash.</li>
              <li>No uses la mascota sobre fondos saturados.</li>
              <li>No repitas la Ø como sticker en todo el cuerpo.</li>
            </ul>
          </div>
        </section>

        <section className="mt-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">Descargas</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {DOWNLOADS.map((d) => (
              <a
                key={d.href}
                href={d.href}
                download
                className="border border-line px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/60 transition hover:border-acid/60 hover:text-acid"
              >
                {d.label} ↓
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
