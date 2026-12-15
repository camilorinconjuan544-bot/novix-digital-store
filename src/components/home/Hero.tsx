"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MascotNova } from "@/components/brand/MascotNova";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero({
  stats,
}: {
  stats: { products: number; categories: number; combos: number };
}) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_10%,rgba(124,58,237,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_10%_80%,rgba(0,217,255,0.12),transparent_60%)]" />
        <div className="hairline-grid absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]" />
        <div className="absolute -right-40 top-1/4 h-[520px] w-[520px] rotate-45 border border-neon/20" />
        <div className="absolute -right-24 top-1/3 h-[380px] w-[380px] rotate-45 border border-electric/15" />
      </div>

      <div className="container-nx relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-16">
        <div className="relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="flex items-center gap-2 border border-acid/30 bg-acid/5 px-2.5 py-1">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-acid">
                Catálogo activo
              </span>
            </span>
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-bone/40">
              Streaming · Música · Anime · Digital
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.08}
            className="display mt-6 text-[clamp(2.05rem,5.1vw,4.4rem)] leading-[0.94] tracking-[-0.01em] text-bone"
          >
            <span className="block whitespace-nowrap">El entretenimiento</span>
            <span className="relative block whitespace-nowrap">
              no tiene <span className="text-acid">límites.</span>
              <span className="absolute -right-4 top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 bg-acid sm:block" />
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="mt-6 max-w-lg text-base leading-relaxed text-bone/60 md:text-lg"
          >
            Descubre una nueva forma de disfrutar tus plataformas y servicios digitales favoritos.
            Catálogo claro, atención directa y condiciones sin letras chiquitas.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.24}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/catalogo" size="lg" icon="arrowRight">
              Explorar catálogo
            </ButtonLink>
            <ButtonLink href="/combos" size="lg" variant="secondary" icon="gift">
              Ver promociones
            </ButtonLink>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.32}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6"
          >
            {[
              { label: "Servicios", value: stats.products },
              { label: "Categorías", value: stats.categories },
              { label: "Combos", value: stats.combos },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-bone/35">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-bold text-bone">
                  {String(stat.value).padStart(2, "0")}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="relative z-0 mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-none"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute inset-0 rounded-full bg-neon/15 blur-3xl" />
            <svg
              viewBox="0 0 400 400"
              className="spin-slow absolute inset-0 h-full w-full text-bone/25"
              aria-hidden="true"
            >
              <defs>
                <path id="hero-ring" d="M200,200 m-172,0 a172,172 0 1,1 344,0 a172,172 0 1,1 -344,0" />
              </defs>
              <text className="font-mono text-[13px] uppercase tracking-[0.5em]" fill="currentColor">
                <textPath href="#hero-ring">
                  NØVIX · SIN LÍMITES · NØVIX · SIN LÍMITES · NØVIX · SIN LÍMITES ·
                </textPath>
              </text>
            </svg>
            <MascotNova
              pose="hero"
              bare
              reduced={!!reduced}
              label="NØVA, mascota oficial de NØVIX, mensajera de la señal"
              className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
            />

            <motion.span
              animate={reduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="chamfer-sm absolute left-0 top-[22%] border border-neon/40 bg-void/80 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/80 backdrop-blur"
            >
              Streaming
            </motion.span>
            <motion.span
              animate={reduced ? undefined : { y: [0, 9, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="chamfer-sm absolute right-0 top-[38%] border border-electric/40 bg-void/80 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/80 backdrop-blur"
            >
              Música
            </motion.span>
            <motion.span
              animate={reduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="chamfer-sm absolute bottom-[16%] left-[6%] border border-acid/40 bg-void/80 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/80 backdrop-blur"
            >
              Anime · Digital
            </motion.span>
          </div>
        </motion.div>
      </div>

      <div className="container-nx relative flex items-center justify-between border-t border-line/60 py-4">
        <Link
          href="#categorias"
          className="flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-bone/40 transition hover:text-acid"
        >
          <Icon name="chevronDown" size={14} />
          Desliza para explorar
        </Link>
        <p className="hidden font-mono text-[0.55rem] uppercase tracking-[0.24em] text-bone/25 sm:block">
          Tu entretenimiento. Sin límites.
        </p>
      </div>
    </section>
  );
}
