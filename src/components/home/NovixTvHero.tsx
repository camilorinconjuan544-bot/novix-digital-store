"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { BrandArt } from "@/components/brand/BrandArt";
import { Isotope } from "@/components/brand/Logo";
import { useCart } from "@/components/shop/CartProvider";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { formatMoney } from "@/lib/money";
import type { ProductView } from "@/lib/types";

const TICKER = ["Streaming", "Música", "Anime", "Digital", "Combos", "Señal NØVIX"];

export function NovixTvHero({ products }: { products: ProductView[] }) {
  const current = products[0] ?? FALLBACK_PRODUCTS[0];
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const tiltX = useSpring(rx, { stiffness: 160, damping: 22 });
  const tiltY = useSpring(ry, { stiffness: 160, damping: 22 });

  function addCurrent() {
    add({
      slug: current.slug,
      name: current.name,
      price: current.price,
      modality: current.modality,
      duration: current.duration,
      accent: current.accent,
      art: current.art,
      priceVerified: current.priceVerified,
      categoryName: current.category.name,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rx.set(((event.clientY - rect.top) / rect.height - 0.5) * -4);
    ry.set(((event.clientX - rect.left) / rect.width - 0.5) * 6);
  }

  const soldOut = current.availability === "sold_out";

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-b border-line bg-[#070709] text-[#e8e6ea]">
      <motion.div style={{ scaleX: scrollYProgress }} className="absolute left-0 top-0 z-20 h-[2px] w-full origin-left bg-[linear-gradient(90deg,#4c1d95,#a78bfa,#4c1d95)]" />
      <motion.div style={{ y: glowY }} className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#4c1d95]/25 blur-[120px]" />
      <motion.div style={{ y: glowY }} className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#a78bfa]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-3 py-4 sm:px-5 sm:py-6">
        <div className="grid overflow-hidden border border-[#e8e6ea]/15 bg-[#101014] shadow-[0_40px_120px_rgba(0,0,0,0.55)] lg:grid-cols-[0.82fr_1.18fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-10 p-5 sm:p-7 lg:p-9"
          >
            <div>
              <p className="font-mono text-[0.38rem] uppercase tracking-[0.2em] text-[#a78bfa]">
                NØVIX TV · Editorial
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.2rem)] uppercase leading-[0.84] tracking-[-0.02em]">
                La señal,
                <br />
                <span className="italic brand-gradient-text">sin ruido.</span>
              </h1>
              <p className="mt-4 max-w-md text-[0.8rem] leading-relaxed text-[#e8e6ea]/50">
                {current.tagline} Una pantalla limpia, precio claro y la marca en primer plano.
              </p>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 flex flex-wrap items-baseline gap-4"
              >
                <span className="font-display text-3xl leading-none">{formatMoney(current.price)}</span>
                <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-[#e8e6ea]/35">
                  {current.duration}
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/producto/${current.slug}`}
                  className="inline-flex border border-[#e8e6ea]/20 px-4 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-[#e8e6ea]/75 transition hover:border-[#a78bfa] hover:text-[#a78bfa]"
                >
                  Ver ficha →
                </Link>
                <button
                  type="button"
                  onClick={addCurrent}
                  disabled={soldOut}
                  className="inline-flex border border-transparent brand-gradient px-4 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-[#070709] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {soldOut ? "Sin disponibilidad" : added ? "Añadido ✓" : "Añadir a mi señal"}
                </button>
              </div>
              <p className="mt-4 font-mono text-[0.32rem] uppercase tracking-[0.14em] text-[#e8e6ea]/25">
                Pago validado · Activación humana
              </p>
            </motion.div>
          </motion.div>

          <div
            className="group relative min-h-[320px] overflow-hidden border-t border-[#e8e6ea]/10 lg:min-h-[480px] lg:border-l lg:border-t-0"
            style={{ perspective: 1200 }}
          >
            <motion.div
              onPointerMove={tilt}
              onPointerLeave={() => {
                rx.set(0);
                ry.set(0);
              }}
              style={{ rotateX: tiltX, rotateY: tiltY, y: artY, transformStyle: "preserve-3d" }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.035]">
                <BrandArt
                  slug={current.slug}
                  name={current.name}
                  accent={current.accent}
                  categorySlug={current.category.slug}
                  style="neon"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(76,29,149,0.24),transparent_58%)]" />
              <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_4px)]" />

              <motion.span
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-4 top-[29%] border border-[#e8e6ea]/15 bg-black/45 px-2.5 py-1.5 font-mono text-[0.34rem] uppercase tracking-[0.14em] text-[#e8e6ea]/60 backdrop-blur"
              >
                Streaming
              </motion.span>
              <motion.span
                animate={reduce ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-4 top-[48%] border border-[#a78bfa]/30 bg-black/45 px-2.5 py-1.5 font-mono text-[0.34rem] uppercase tracking-[0.14em] text-[#e8e6ea]/80 backdrop-blur"
              >
                Música
              </motion.span>
              <motion.span
                animate={reduce ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[24%] left-[8%] border border-[#a78bfa]/25 bg-black/45 px-2.5 py-1.5 font-mono text-[0.34rem] uppercase tracking-[0.14em] text-[#e8e6ea]/75 backdrop-blur"
              >
                Anime
              </motion.span>

              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-[#e8e6ea]/50">
                    {current.category.name} · {current.duration}
                  </span>
                  <Isotope className="h-8 w-8 opacity-90" />
                </div>
                <div>
                  <p className="font-mono text-[0.34rem] uppercase tracking-[0.18em] text-[#e8e6ea]/50">
                    Ahora en pantalla
                  </p>
                  <p className="mt-1 break-words font-display text-2xl uppercase leading-none">
                    {current.name}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-3 sm:px-5">
        <div className="overflow-hidden border-x border-b border-[#e8e6ea]/15 bg-[#101014] py-2">
          <div className="marquee-track flex w-max items-center gap-6 font-mono text-[0.38rem] uppercase tracking-[0.18em] text-[#e8e6ea]/30">
            {[...TICKER, ...TICKER].map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-6">
                {item}
                <span className="h-1 w-1 bg-[#a78bfa]/60" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
