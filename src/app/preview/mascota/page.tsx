"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MascotNovaPremium } from "@/components/brand/MascotNovaPremium";
import { DialLogo } from "@/components/brand/DialLogo";

function GoldRule({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-gradient-to-r from-transparent via-[#D9A441]/70 to-transparent ${className}`} />;
}

export default function MascotShowcasePage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9A441]/25 pb-5">
        <Link href="/" className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#F3EAD8]/55 transition hover:text-[#F3EAD8]">
          ← Volver a la tienda
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/preview/mascota/senal"
            className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#35E0F0] underline decoration-[#35E0F0]/40 underline-offset-4"
          >
            Ver la mascota final: zorro de señal →
          </Link>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#D9A441]">
            NØVIX · Edición 02 · NØVA / Calavera
          </span>
        </div>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#35E0F0]">La mascota, otra vez</p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-black leading-[0.82] tracking-[-0.06em]">
            NØVA dejó de ser<br />
            <span className="bg-gradient-to-r from-[#E8C27A] via-[#F6E3B4] to-[#C08A2E] bg-clip-text text-transparent">
              <em>un ícono.</em>
            </span>
          </h1>
        </div>
        <div className="border-l border-[#D9A441]/30 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#F3EAD8]/60">
            No es un recoloreo. Es una NØVA nueva: calavera con orejas de zorro, gafas cobalto, cadena Ø,
            chaqueta, mano de hueso y cassette. Tinta, halftone y foil para que se sienta ilustrada,
            no armada con formas básicas.
          </p>
          <p className="nvx-hand mt-6 text-2xl text-[#E8C27A]">la mensajera, pero con más calle.</p>
        </div>
      </section>

      <section className="mt-12 overflow-hidden border border-[#D9A441]/25 bg-[#070707]">
        <div className="relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(36,64,216,0.35),transparent_55%)]" />
          <div className="relative z-10">
            <DialLogo markClassName="h-9 w-9" wordmarkClassName="text-[1.2rem] text-[#F3EAD8]" />
            <p className="mt-8 font-mono text-[0.52rem] uppercase tracking-[0.2em] text-[#35E0F0]">
              NØVA / Calavera · Edición 02
            </p>
            <h2 className="ed-serif mt-3 text-[clamp(2.4rem,4.6vw,4.6rem)] font-black leading-[0.86] tracking-[-0.05em] text-[#F3EAD8]">
              La señal también<br />
              <em className="text-[#E8C27A]">tiene cara.</em>
            </h2>
            <p className="mt-5 max-w-md text-[0.9rem] leading-relaxed text-[#F3EAD8]/55">
              Una mascota con actitud, no un sticker. La calavera con orejas de zorro conserva las orejas y el
              instinto de NØVA; las gafas, la cadena y el cassette la vuelven personaje.
            </p>
            <GoldRule className="mt-7" />
            <div className="mt-5 grid grid-cols-2 gap-3 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#F3EAD8]/50">
              <span>· Calavera con orejas</span>
              <span>· Gafas cobalto</span>
              <span>· Cadena Ø</span>
              <span>· Cassette SIDE A</span>
              <span>· Tinta + halftone</span>
              <span>· Chaqueta y audífonos</span>
            </div>
          </div>
          <motion.div
            className="relative z-10 flex justify-center"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <MascotNovaPremium className="h-auto w-full max-w-[560px] drop-shadow-[0_30px_80px_rgba(0,0,0,0.65)]" />
          </motion.div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="border border-[#D9A441]/20 bg-[#12100E] p-5">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]">Avatar / app icon</p>
          <div className="mt-5 flex justify-center">
            <div className="h-48 w-48 overflow-hidden rounded-full border border-[#D9A441]/50 bg-[#070707] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <MascotNovaPremium viewBox="150 70 340 340" className="h-full w-full" label="Avatar de NØVA" />
            </div>
          </div>
          <p className="mt-4 text-[0.78rem] leading-relaxed text-[#F3EAD8]/50">
            La cabeza funciona sola: gafas, orejas y calavera. Se lee a 32 px.
          </p>
        </div>
        <div className="border border-[#D9A441]/20 bg-[#12100E] p-5">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]">Sticker</p>
          <div className="mt-5 flex justify-center">
            <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-[#FFB020] bg-[#070707] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <MascotNovaPremium viewBox="150 70 340 340" className="h-full w-full" label="Sticker de NØVA" />
            </div>
          </div>
          <p className="mt-4 text-[0.78rem] leading-relaxed text-[#F3EAD8]/50">
            La misma cabeza con borde mantequilla para empaques, historias y sellos.
          </p>
        </div>
        <div className="border border-[#D9A441]/20 bg-[#12100E] p-5">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]">Detalle</p>
          <div className="mt-5 h-48 overflow-hidden border border-[#D9A441]/30 bg-[#070707]">
            <MascotNovaPremium viewBox="220 220 260 260" className="h-full w-full" label="Detalle de la calavera de NØVA" />
          </div>
          <p className="mt-4 text-[0.78rem] leading-relaxed text-[#F3EAD8]/50">
            Hueso, hatching y gafas. El detalle que antes no existía.
          </p>
        </div>
      </section>

      <section className="mt-12 border border-[#D9A441]/25 bg-[#12100E] p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#D9A441]">Qué cambió</p>
            <h2 className="ed-serif mt-3 text-4xl font-black leading-none text-[#F3EAD8] md:text-5xl">De ícono a personaje.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-[#F3EAD8]/55">
              La NØVA anterior era un zorro neón de cuerpo entero. Esta es una calavera con orejas de zorro con
              historia: chaqueta, cadena, cassette y una mano que sostiene la señal. El estilo es
              tinta + halftone, no degradado genérico.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Calavera con orejas", "Conserva las orejas y la actitud; el resto es hueso."],
              ["02", "Gafas cobalto", "El gesto de actitud; lentes con reflejo cyan."],
              ["03", "Cadena Ø", "El símbolo de la marca, ahora en el personaje."],
              ["04", "Cassette", "La señal física; reemplaza el cigarrillo por música."],
            ].map(([number, name, text]) => (
              <div key={name} className="border border-[#D9A441]/20 bg-[#0B0A09] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[0.55rem] tracking-[0.16em] text-[#D9A441]">{number}</span>
                  <span className="ed-serif text-xl font-black text-[#F3EAD8]">{name}</span>
                </div>
                <p className="mt-2 text-[0.76rem] leading-relaxed text-[#F3EAD8]/50">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9A441]/25 pt-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#F3EAD8]/45">
        <span>NØVIX · NØVA / Calavera · Edición 02</span>
        <span>Si te gusta, la aplico a la home y a la sección de marca.</span>
      </footer>
    </main>
  );
}
