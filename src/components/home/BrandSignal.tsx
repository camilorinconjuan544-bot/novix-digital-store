"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { RemotionStingPlayer } from "@/components/preview/labs/RemotionStingPlayer";

const TAGS = ["Logo sting", "Reel 9:16", "Explicador de activación", "Ads"];

export function BrandSignal() {
  const reduce = useReducedMotion();

  return (
    <section id="marca" className="relative scroll-mt-28 overflow-hidden border-b border-line bg-bone px-5 py-16 text-void lg:px-8 lg:py-24">
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-acid/10 blur-[100px]" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">05 / Marca</p>
          <h2 className="mt-3 max-w-xl font-display text-[clamp(2.5rem,4.8vw,4.6rem)] uppercase leading-[0.86] text-void">
            La marca en
            <br />
            <span className="italic text-acid">movimiento.</span>
          </h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-void/45">
            Un logo sting de seis segundos, una versión vertical para Reels y un explicador de activación. La misma
            señal, ahora en video.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span key={tag} className="border border-void/15 px-2.5 py-2 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-void/40">
                {tag}
              </span>
            ))}
          </div>
          <Link
            href="/catalogo"
            className="mt-7 inline-flex h-11 items-center gap-2 border border-void/20 px-4 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-void/65 transition hover:border-acid hover:text-acid"
          >
            Entrar al catálogo
            <Icon name="arrowRight" size={13} />
          </Link>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative"
        >
          <div className="border border-void/15 bg-[#111114] p-2 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.6)]">
            <RemotionStingPlayer controls={false} />
          </div>
          <div className="flex items-center justify-between border-x border-b border-void/15 px-3 py-2 font-mono text-[0.36rem] uppercase tracking-[0.12em] text-void/35">
            <span>Remotion / 1080 × 1080</span>
            <span className="text-acid">6 s · loop</span>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1280px] overflow-hidden border-y border-void/10 py-2">
        <div className="marquee-track flex w-max items-center gap-6 font-mono text-[0.4rem] uppercase tracking-[0.18em] text-void/30">
          {["Señal", "Cromo", "NØVA", "Streaming", "Música", "Anime", "Digital"].flatMap((item) =>
            [0, 1].map((index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-6">
                {item}
                <span className="h-1 w-1 bg-acid/50" />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
