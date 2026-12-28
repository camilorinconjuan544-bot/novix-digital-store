import type { Metadata } from "next";
import Link from "next/link";
import { MASCOT_PROPOSALS, MascotProposals } from "@/components/brand/MascotProposals";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "4 propuestas de mascota — NØVIX",
  robots: { index: false, follow: false },
};

export default function MascotProposalsPage() {
  return (
    <main className="min-h-screen bg-[#070709] px-4 py-10 text-[#e8e6ea] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-[#a78bfa]">
              NØVIX / Personaje
            </p>
            <h1 className="mt-2 font-display text-4xl uppercase leading-none sm:text-6xl">
              Elige tu NØVA.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#e8e6ea]/55">
              Dos piezas aprobadas para la marca: la NØVA principal y su versión sticker. El
              isotipo de corona queda como favicon, avatar e icono de app.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 border border-white/15 px-4 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#e8e6ea]/70 transition hover:border-[#a78bfa]/60 hover:text-[#e8e6ea]"
          >
            <Icon name="arrowRight" size={13} className="rotate-180" />
            Volver a la tienda
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {MASCOT_PROPOSALS.map((item) => (
            <article
              key={item.variant}
              className="group overflow-hidden border border-white/10 bg-[#0d0d12] transition hover:border-[#7c3aed]/60"
            >
              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[radial-gradient(60%_70%_at_50%_30%,rgba(124,58,237,0.24),transparent_70%)] p-8">
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070709] to-transparent" />
                <MascotProposals variant={item.variant} className="relative z-10 h-64 w-auto drop-shadow-[0_0_30px_rgba(124,58,237,0.22)]" />
                <span className="absolute right-4 top-4 border border-white/15 bg-[#070709]/70 px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-[#e8e6ea]/40">
                  {item.variant}
                </span>
              </div>
              <div className="border-t border-white/10 p-5">
                <h2 className="font-display text-2xl uppercase leading-none text-[#e8e6ea]">
                  {item.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#e8e6ea]/50">{item.note}</p>
                <div className="mt-4 flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#a78bfa]">
                  <span className="h-1.5 w-1.5 bg-[#7c3aed]" />
                  Queda en la marca
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 border border-[#7c3aed]/30 bg-[#7c3aed]/[0.06] p-5">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#a78bfa]">
            Cómo se aplica
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#e8e6ea]/60">
            La 01 se usa en el home, club, checkout, carrito, categorías y estados vacíos. La 02
            queda como mascota secundaria; el isotipo de corona se usa como avatar, favicon e
            icono de app.
          </p>
        </div>
      </div>
    </main>
  );
}
