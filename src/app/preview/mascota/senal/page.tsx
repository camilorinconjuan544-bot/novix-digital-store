import type { Metadata } from "next";
import Link from "next/link";
import { FoxMark } from "@/components/brand/FoxMark";
import { MascotSignal } from "@/components/brand/MascotSignal";

export const metadata: Metadata = {
  title: "NØVA — zorro de señal",
  robots: { index: false, follow: false },
};

export default function SenalPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-8 md:px-10 md:py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9A441]/25 pb-5">
        <Link
          href="/preview/mascota"
          className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#F3EAD8]/55 transition hover:text-[#F3EAD8]"
        >
          ← Volver a la mascota
        </Link>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#D9A441]">
          NØVIX · NØVA / Zorro de señal
        </span>
      </header>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="relative border border-[#EFEDE8]/20 bg-[#1F3BE8] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
          <span className="absolute left-4 top-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#EFEDE8]/60">
            NØVA / señal
          </span>
          <MascotSignal className="mx-auto h-[560px] w-auto max-w-full" label="NØVA, zorro de señal" />
        </div>

        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#35E0F0]">
            Dirección B aplicada
          </p>
          <h1 className="ed-serif mt-4 text-[clamp(2.8rem,6vw,5rem)] font-black leading-[0.86] tracking-[-0.05em]">
            El zorro que
            <br />
            <em>lleva la señal.</em>
          </h1>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-[#F3EAD8]/60">
            Cuerpo completo, cassette, cola de onda y señal. La cabeza es la misma del símbolo;
            el cuerpo le da gesto y oficio. Sin calavera, sin gafas, sin cadena.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="border border-[#D9A441]/25 p-4">
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#D9A441]">Marca</p>
              <FoxMark className="mt-3 h-14 w-14" />
              <p className="mt-2 text-[0.66rem] text-[#F3EAD8]/45">Símbolo / favicon</p>
            </div>
            <div className="border border-[#D9A441]/25 p-4">
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#D9A441]">Mascota</p>
              <MascotSignal className="mt-1 h-24 w-auto" />
              <p className="mt-2 text-[0.66rem] text-[#F3EAD8]/45">Cuerpo completo / home</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {[
              ["#1F3BE8", "azul señal"],
              ["#FF2E8B", "rosa Ø"],
              ["#EFEDE8", "hueso"],
              ["#35E0F0", "cian señal"],
              ["#FFB020", "ámbar alerta"],
            ].map(([color, name]) => (
              <span key={color} className="flex flex-col items-center gap-1">
                <span className="h-6 w-6 border border-[#F3EAD8]/20" style={{ background: color }} />
                <span className="font-mono text-[0.38rem] uppercase tracking-[0.1em] text-[#F3EAD8]/30">
                  {name}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="border border-[#D9A441]/25 bg-[#171310] p-5">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#F3EAD8]/35">Sobre oscuro</p>
          <MascotSignal className="mx-auto mt-2 h-56 w-auto" />
        </div>
        <div className="border border-[#EFEDE8]/25 bg-[#1F3BE8] p-5">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#EFEDE8]/60">96 px</p>
          <MascotSignal className="mx-auto mt-2 h-24 w-auto" />
        </div>
        <div className="border border-[#D9A441]/25 bg-white p-5">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#171310]/35">48 px</p>
          <MascotSignal className="mx-auto mt-2 h-12 w-auto" />
        </div>
      </section>
    </main>
  );
}
