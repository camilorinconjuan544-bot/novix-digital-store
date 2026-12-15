"use client";

import Link from "next/link";
import { clsx } from "clsx";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { Mascot } from "@/components/brand/Mascot";
import { MascotNova } from "@/components/brand/MascotNova";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

export type HeroVariant = "a" | "b" | "c" | "d" | "e";

const OPTIONS: { id: HeroVariant; letter: string; title: string; note: string }[] = [
  {
    id: "a",
    letter: "A",
    title: "Mascota viva",
    note: "El mismo personaje, pero respira, parpadea, mueve la cabeza y sigue el cursor. Sin cambiar el arte.",
  },
  {
    id: "b",
    letter: "B",
    title: "Nuevo personaje",
    note: "NØVI, un host expresivo con ojos LED, antena, saludo animado y burbuja de diálogo.",
  },
  {
    id: "c",
    letter: "C",
    title: "Copy que vende",
    note: "Titular con beneficio concreto, plataforma rotativa, sellos de confianza y oferta visible.",
  },
  {
    id: "d",
    letter: "D",
    title: "Escena viva",
    note: "Aurora animada, spotlight que sigue el cursor, tarjetas de categoría flotando y ticker en vivo.",
  },
  {
    id: "e",
    letter: "E",
    title: "NØVA · mascota de marca",
    note: "Zorro neón vectorizado: la Ø de NØVIX en la frente y el pecho, audífonos, cola con punta clara y gestos propios.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function HeroPreview({ variant }: { variant: HeroVariant }) {
  const active = OPTIONS.find((option) => option.id === variant) ?? OPTIONS[0];
  return (
    <div className="min-h-screen bg-void text-bone">
      <div className="sticky top-0 z-50 border-b border-line bg-void/95 backdrop-blur">
        <div className="container-nx flex flex-wrap items-center gap-2 py-3">
          <span className="mr-2 font-mono text-[0.55rem] uppercase tracking-[0.22em] text-bone/35">
            Preview hero
          </span>
          {OPTIONS.map((option) => (
            <Link
              key={option.id}
              href={`/preview/hero?v=${option.id}`}
              className={clsx(
                "chamfer-sm flex items-center gap-2 border px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] transition",
                option.id === variant
                  ? "border-acid bg-acid text-bone"
                  : "border-line text-bone/60 hover:border-acid/60 hover:text-acid",
              )}
            >
              <span className="font-display text-sm">{option.letter}</span>
              {option.title}
            </Link>
          ))}
          <Link
            href="/"
            className="ml-auto font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/40 transition hover:text-acid"
          >
            Volver al sitio
          </Link>
        </div>
        <div className="container-nx pb-3">
          <p className="text-[0.72rem] leading-relaxed text-bone/45">{active.note}</p>
        </div>
      </div>

      {variant === "a" && <VariantA />}
      {variant === "b" && <VariantB />}
      {variant === "c" && <VariantC />}
      {variant === "d" && <VariantD />}
      {variant === "e" && <VariantE />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function HeroCopy({
  eyebrow,
  title,
  subtitle,
  ctas,
  footer,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  subtitle: string;
  ctas?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="relative z-10">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0}
        className="flex flex-wrap items-center gap-3"
      >
        {eyebrow}
      </motion.div>
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0.08}
        className="display mt-6 text-[clamp(2.05rem,5.1vw,4.4rem)] leading-[0.94] tracking-[-0.01em] text-bone"
      >
        {title}
      </motion.h1>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0.16}
        className="mt-6 max-w-lg text-base leading-relaxed text-bone/60 md:text-lg"
      >
        {subtitle}
      </motion.p>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0.24}
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        {ctas ?? <DefaultCtas />}
      </motion.div>
      {footer && (
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.32} className="mt-10">
          {footer}
        </motion.div>
      )}
    </div>
  );
}

function DefaultCtas() {
  return (
    <>
      <ButtonLink href="/catalogo" size="lg" icon="arrowRight">
        Explorar catálogo
      </ButtonLink>
      <ButtonLink href="/combos" size="lg" variant="secondary" icon="gift">
        Ver promociones
      </ButtonLink>
    </>
  );
}

function Eyebrow({ label, extra }: { label: string; extra?: string }) {
  return (
    <>
      <span className="flex items-center gap-2 border border-acid/30 bg-acid/5 px-2.5 py-1">
        <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-acid">{label}</span>
      </span>
      {extra && (
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-bone/40">{extra}</span>
      )}
    </>
  );
}

function Stats() {
  return (
    <dl className="grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
      {[
        { label: "Servicios", value: 10 },
        { label: "Categorías", value: 4 },
        { label: "Combos", value: 3 },
      ].map((stat) => (
        <div key={stat.label}>
          <dt className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-bone/35">{stat.label}</dt>
          <dd className="mt-1 font-mono text-2xl font-bold text-bone">
            {String(stat.value).padStart(2, "0")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function HeroFooter() {
  return (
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
  );
}

function RingText() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="spin-slow absolute inset-0 h-full w-full text-bone/25"
      aria-hidden="true"
    >
      <defs>
        <path id="preview-hero-ring" d="M200,200 m-172,0 a172,172 0 1,1 344,0 a172,172 0 1,1 -344,0" />
      </defs>
      <text className="font-mono text-[13px] uppercase tracking-[0.5em]" fill="currentColor">
        <textPath href="#preview-hero-ring">
          NØVIX · SIN LÍMITES · NØVIX · SIN LÍMITES · NØVIX · SIN LÍMITES ·
        </textPath>
      </text>
    </svg>
  );
}

function Backdrop({ variant }: { variant: "a" | "b" | "c" }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_10%,rgba(124,58,237,0.28),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_10%_80%,rgba(0,217,255,0.12),transparent_60%)]" />
      <div className="hairline-grid absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]" />
      <div className="absolute -right-40 top-1/4 h-[520px] w-[520px] rotate-45 border border-neon/20" />
      <div className="absolute -right-24 top-1/3 h-[380px] w-[380px] rotate-45 border border-electric/15" />
      {variant === "b" && (
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_30%_20%,rgba(0,217,255,0.10),transparent_60%)]" />
      )}
      {variant === "c" && (
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_30%,rgba(244,114,182,0.08),transparent_60%)]" />
      )}
    </div>
  );
}

function useTilt() {
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const sx = useSpring(nx, { stiffness: 90, damping: 18 });
  const sy = useSpring(ny, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const tx = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const ty = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const onMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    nx.set((event.clientX - rect.left) / rect.width - 0.5);
    ny.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onMouseLeave = () => {
    nx.set(0);
    ny.set(0);
  };
  return { rotateX, rotateY, tx, ty, onMouseMove, onMouseLeave };
}

function FloatingPills({ reduced }: { reduced: boolean }) {
  const pills = [
    { label: "Streaming", className: "left-0 top-[22%] border-neon/40", duration: 5, offset: -8 },
    { label: "Música", className: "right-0 top-[38%] border-electric/40", duration: 6, offset: 9 },
    { label: "Anime · Digital", className: "bottom-[16%] left-[6%] border-acid/40", duration: 7, offset: -6 },
  ];
  return (
    <>
      {pills.map((pill) => (
        <motion.span
          key={pill.label}
          animate={reduced ? undefined : { y: [0, pill.offset, 0] }}
          transition={{ duration: pill.duration, repeat: Infinity, ease: "easeInOut" }}
          className={clsx(
            "chamfer-sm absolute border bg-void/80 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/80 backdrop-blur",
            pill.className,
          )}
        >
          {pill.label}
        </motion.span>
      ))}
    </>
  );
}

function VisorFx({ reduced }: { reduced: boolean }) {
  return (
    <div
      className="pointer-events-none absolute opacity-70 transition-opacity duration-500 group-hover:opacity-100"
      style={{ left: "37.4%", top: "27.1%", width: "25.2%", height: "6.1%" }}
      aria-hidden
    >
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-electric/10" />
        {!reduced && (
          <motion.div
            className="absolute inset-x-0 h-[2px] bg-electric/90 shadow-[0_0_10px_2px_rgba(0,217,255,0.8)]"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <motion.div
          className="absolute inset-0 bg-void"
          style={{ transformOrigin: "top" }}
          animate={reduced ? undefined : { scaleY: [0, 1, 0] }}
          transition={{
            duration: 0.24,
            repeat: Infinity,
            repeatDelay: 4.2,
            times: [0, 0.5, 1],
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A — Mascota viva                                                    */
/* ------------------------------------------------------------------ */

function VariantA() {
  const reduced = useReducedMotion();
  const tilt = useTilt();
  return (
    <section
      className="relative overflow-hidden border-b border-line"
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      <Backdrop variant="a" />
      <div className="container-nx relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-16">
        <HeroCopy
          eyebrow={<Eyebrow label="Catálogo activo" extra="Streaming · Música · Anime · Digital" />}
          title={
            <>
              <span className="block whitespace-nowrap">El entretenimiento</span>
              <span className="relative block whitespace-nowrap">
                no tiene <span className="text-acid">límites.</span>
                <span className="absolute -right-4 top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 bg-acid sm:block" />
              </span>
            </>
          }
          subtitle="Descubre una nueva forma de disfrutar tus plataformas y servicios digitales favoritos. Catálogo claro, atención directa y condiciones sin letras chiquitas."
          footer={<Stats />}
        />

        <div className="relative z-0 mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-none">
          <div className="group relative aspect-[4/5] w-full" style={{ perspective: 1000 }}>
            <div className="absolute inset-0 rounded-full bg-neon/15 blur-3xl" />
            <RingText />
            <motion.div
              style={
                reduced
                  ? undefined
                  : {
                      rotateX: tilt.rotateX,
                      rotateY: tilt.rotateY,
                      x: tilt.tx,
                      y: tilt.ty,
                      transformStyle: "preserve-3d",
                    }
              }
              className="absolute inset-0"
            >
              <motion.div
                animate={reduced ? undefined : { scale: [1, 1.012, 1], y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <motion.div
                  animate={reduced ? undefined : { rotate: [-1.4, 1.4, -1.4] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 origin-bottom"
                >
                  <Mascot
                    variant="main"
                    label="Personaje oficial de NØVIX con visor y pasamontañas"
                    className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
                  />
                  <VisorFx reduced={!!reduced} />
                </motion.div>
              </motion.div>
            </motion.div>
            <FloatingPills reduced={!!reduced} />
          </div>
        </div>
      </div>
      <HeroFooter />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* B — Nuevo personaje (NØVI)                                          */
/* ------------------------------------------------------------------ */

function NovaMascot({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 460 560"
      className="h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
      role="img"
      aria-label="NØVI, asistente virtual de la tienda"
    >
      <defs>
        <radialGradient id="nv-halo" cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="#7C3AED" stopOpacity="0.32" />
          <stop offset="0.5" stopColor="#A020F0" stopOpacity="0.18" />
          <stop offset="1" stopColor="#E6E8EE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nv-head" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#3B3350" />
          <stop offset="0.55" stopColor="#211B2C" />
          <stop offset="1" stopColor="#100D16" />
        </linearGradient>
        <linearGradient id="nv-body" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#322A44" />
          <stop offset="1" stopColor="#120F18" />
        </linearGradient>
        <linearGradient id="nv-eye" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F472B6" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <filter id="nv-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="nv-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <ellipse cx="230" cy="250" rx="210" ry="210" fill="url(#nv-halo)" />

      <motion.g
        animate={reduced ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="230" cy="512" rx="96" ry="16" fill="#A020F0" opacity="0.22" filter="url(#nv-soft)" />
        <ellipse cx="230" cy="508" rx="70" ry="10" fill="none" stroke="#7C3AED" strokeOpacity="0.35" strokeWidth="2" />

        <rect x="166" y="350" width="128" height="126" rx="46" fill="url(#nv-body)" stroke="#4B3F60" strokeWidth="2.5" />
        <circle cx="230" cy="404" r="22" fill="#0A0D12" stroke="#7C3AED" strokeOpacity="0.7" strokeWidth="2" />
        <motion.circle
          cx="230"
          cy="404"
          r="9"
          fill="#F472B6"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={reduced ? undefined : { scale: [0.8, 1.15, 0.8], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />

        <rect x="96" y="360" width="58" height="52" rx="24" fill="url(#nv-body)" stroke="#4B3F60" strokeWidth="2.5" />
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "top center" }}
          animate={reduced ? undefined : { rotate: [0, 16, -4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 3.8, ease: "easeInOut" }}
        >
          <rect x="306" y="356" width="58" height="52" rx="24" fill="url(#nv-body)" stroke="#4B3F60" strokeWidth="2.5" />
          <path d="M318 372v24M330 370v28M342 372v24" stroke="#7C3AED" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>

        <rect x="124" y="128" width="212" height="196" rx="66" fill="url(#nv-head)" stroke="#5B4B72" strokeWidth="2.5" />
        <rect x="148" y="154" width="164" height="136" rx="46" fill="#090D12" stroke="#7C3AED" strokeOpacity="0.55" strokeWidth="2" />

        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={reduced ? undefined : { scaleY: [1, 0.08, 1] }}
          transition={{ duration: 0.22, repeat: Infinity, repeatDelay: 4, times: [0, 0.5, 1], ease: "easeInOut" }}
        >
          <rect x="184" y="190" width="34" height="48" rx="17" fill="url(#nv-eye)" filter="url(#nv-glow)" />
          <rect x="242" y="190" width="34" height="48" rx="17" fill="url(#nv-eye)" filter="url(#nv-glow)" />
        </motion.g>

        <path d="M198 248 Q230 270 262 248" fill="none" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="176" cy="252" r="5" fill="#A020F0" opacity="0.55" />
        <circle cx="284" cy="252" r="5" fill="#A020F0" opacity="0.55" />

        <line x1="230" y1="128" x2="230" y2="92" stroke="#4B3F60" strokeWidth="6" strokeLinecap="round" />
        <motion.circle
          cx="230"
          cy="86"
          r="10"
          fill="#F472B6"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={reduced ? undefined : { scale: [0.85, 1.15, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        <path d="M124 214 C104 214 102 250 120 264" fill="none" stroke="#4B3F60" strokeWidth="10" strokeLinecap="round" />
        <path d="M336 214 C356 214 358 250 340 264" fill="none" stroke="#4B3F60" strokeWidth="10" strokeLinecap="round" />
        <rect x="98" y="196" width="34" height="70" rx="16" fill="#1B1722" stroke="#4B3F60" strokeWidth="2.5" />
        <rect x="328" y="196" width="34" height="70" rx="16" fill="#1B1722" stroke="#4B3F60" strokeWidth="2.5" />
        <ellipse cx="115" cy="231" rx="7" ry="18" fill="#A020F0" opacity="0.7" />
        <ellipse cx="345" cy="231" rx="7" ry="18" fill="#7C3AED" opacity="0.7" />
      </motion.g>
    </svg>
  );
}

function VariantB() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Backdrop variant="b" />
      <div className="container-nx relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-16">
        <HeroCopy
          eyebrow={<Eyebrow label="Nuevo host NØVI" extra="Streaming · Música · Anime · Digital" />}
          title={
            <>
              <span className="block whitespace-nowrap">El entretenimiento</span>
              <span className="relative block whitespace-nowrap">
                no tiene <span className="text-acid">límites.</span>
              </span>
            </>
          }
          subtitle="Descubre una nueva forma de disfrutar tus plataformas y servicios digitales favoritos. Catálogo claro, atención directa y condiciones sin letras chiquitas."
          footer={<Stats />}
        />

        <div className="relative z-0 mx-auto w-full max-w-[340px] sm:max-w-[440px] lg:max-w-none">
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute inset-0 rounded-full bg-electric/10 blur-3xl" />
            <div className="absolute inset-0 rounded-full bg-neon/10 blur-3xl" />
            <NovaMascot reduced={!!reduced} />

            <motion.div
              animate={reduced ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="chamfer-sm absolute right-0 top-[2%] z-30 max-w-[190px] border border-electric/40 bg-void/95 px-3 py-2 shadow-[0_0_30px_-10px_rgba(0,217,255,0.6)]"
            >
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-electric">NØVI · En línea</p>
              <p className="mt-1 text-[0.78rem] leading-snug text-bone/80">
                ¡Hola! Soy NØVI. ¿Qué quieres activar hoy?
              </p>
            </motion.div>

            <motion.div
              animate={reduced ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="chamfer-sm absolute bottom-[12%] left-0 z-20 border border-acid/40 bg-void/85 px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-acid backdrop-blur"
            >
              Respuesta en minutos
            </motion.div>
          </div>
        </div>
      </div>
      <HeroFooter />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* C — Copy que vende                                                  */
/* ------------------------------------------------------------------ */

const PLATFORMS = ["Netflix", "Spotify", "Disney+", "ChatGPT", "HBO Max", "Crunchyroll"];

function RotatingPlatform() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((value) => (value + 1) % PLATFORMS.length), 1900);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={PLATFORMS[index]}
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-acid"
        >
          {PLATFORMS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function TrustChips() {
  const items: { icon: IconName; label: string }[] = [
    { icon: "shield", label: "Pago seguro" },
    { icon: "headset", label: "Atención 1:1" },
    { icon: "bolt", label: "Activación rápida" },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item.label}
          className="flex items-center gap-2 border border-line bg-surface px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/60"
        >
          <Icon name={item.icon} size={14} className="text-acid" />
          {item.label}
        </span>
      ))}
    </div>
  );
}

function VariantC() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Backdrop variant="c" />
      <div className="container-nx relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-16">
        <HeroCopy
          eyebrow={
            <>
              <span className="flex items-center gap-2 border border-acid/30 bg-acid/5 px-2.5 py-1">
                <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-acid">Pago en pesos</span>
              </span>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-bone/40">
                Ahora: <RotatingPlatform />
              </span>
            </>
          }
          title={
            <>
              <span className="block">Tus plataformas,</span>
              <span className="relative block">
                activas <span className="text-acid">hoy.</span>
                <span className="absolute -right-4 top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 bg-acid sm:block" />
              </span>
            </>
          }
          subtitle="Netflix, Spotify, Disney+, ChatGPT y más. Activación por personas reales, pago con Nequi o Bancolombia y soporte por WhatsApp."
          ctas={
            <>
              <ButtonLink href="/catalogo" size="lg" icon="arrowRight">
                Ver catálogo
              </ButtonLink>
              <ButtonLink href="/combos" size="lg" variant="secondary" icon="gift">
                Armar mi combo
              </ButtonLink>
            </>
          }
          footer={<TrustChips />}
        />

        <div className="relative z-0 mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-none">
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute inset-0 rounded-full bg-acid/10 blur-3xl" />
            <RingText />
            <motion.div
              animate={reduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Mascot
                variant="main"
                label="Personaje oficial de NØVIX con visor y pasamontañas"
                className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="chamfer-sm absolute right-0 top-[8%] z-20 border border-acid/40 bg-void/90 px-3 py-2 backdrop-blur"
            >
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-acid">Combo DUO</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-bone">$ 56.320</p>
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-bone/45">ahorras $ 7.680</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="chamfer-sm absolute bottom-[10%] left-0 z-20 border border-electric/40 bg-void/90 px-3 py-2 backdrop-blur"
            >
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-electric">Pago en pesos</p>
              <p className="mt-0.5 text-[0.72rem] text-bone/75">Nequi · Bancolombia · Daviplata</p>
            </motion.div>
          </div>
        </div>
      </div>
      <HeroFooter />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* D — Escena viva                                                     */
/* ------------------------------------------------------------------ */

const CATEGORY_CARDS: {
  label: string;
  icon: IconName;
  className: string;
  duration: number;
  offset: number;
}[] = [
  { label: "Streaming", icon: "play", className: "left-0 top-[14%] border-electric/40 text-electric", duration: 5, offset: -8 },
  { label: "Música", icon: "music", className: "right-0 top-[30%] border-neon/40 text-neon", duration: 6, offset: 9 },
  { label: "Anime", icon: "sparkles", className: "left-[2%] bottom-[20%] border-acid/40 text-acid", duration: 7, offset: -6 },
  { label: "Digital", icon: "bolt", className: "right-[4%] bottom-[10%] border-bone/30 text-bone", duration: 6.5, offset: 7 },
];

function CategoryCards({ reduced }: { reduced: boolean }) {
  return (
    <>
      {CATEGORY_CARDS.map((card) => (
        <motion.div
          key={card.label}
          animate={reduced ? undefined : { y: [0, card.offset, 0] }}
          transition={{ duration: card.duration, repeat: Infinity, ease: "easeInOut" }}
          className={clsx(
            "chamfer-sm absolute z-20 flex items-center gap-2 border bg-void/85 px-3 py-2 backdrop-blur",
            card.className,
          )}
        >
          <Icon name={card.icon} size={14} />
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em]">{card.label}</span>
        </motion.div>
      ))}
    </>
  );
}

const TICKER = [
  "Catálogo actualizado hoy",
  "Pago con Nequi o Bancolombia",
  "Soporte real por WhatsApp",
  "Combos con ahorro calculado",
];

function LiveTicker() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((value) => (value + 1) % TICKER.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex items-center gap-2 overflow-hidden">
      <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
      <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-bone/35">Ahora</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={TICKER[index]}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="text-[0.58rem] uppercase tracking-[0.14em] text-bone/70"
        >
          {TICKER[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function VariantD() {
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(0,217,255,0.14), transparent 65%)`;

  const onMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  return (
    <section className="relative overflow-hidden border-b border-line" onMouseMove={onMouseMove}>
      <Backdrop variant="a" />

      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-neon/20 blur-[90px]"
          animate={reduced ? undefined : { x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-1/4 h-[460px] w-[460px] rounded-full bg-electric/10 blur-[100px]"
          animate={reduced ? undefined : { x: [0, -30, 0], y: [0, 40, 0], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-acid/10 blur-[100px]"
          animate={reduced ? undefined : { x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(0deg,#F5F3EE_0px,#F5F3EE_1px,transparent_1px,transparent_4px)]" />
      </div>

      <div className="container-nx relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-16">
        <HeroCopy
          eyebrow={<Eyebrow label="Catálogo activo" extra="Streaming · Música · Anime · Digital" />}
          title={
            <>
              <span className="block whitespace-nowrap">El entretenimiento</span>
              <span className="relative block whitespace-nowrap">
                no tiene <span className="text-acid">límites.</span>
                <span className="absolute -right-4 top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 bg-acid sm:block" />
              </span>
            </>
          }
          subtitle="Descubre una nueva forma de disfrutar tus plataformas y servicios digitales favoritos. Catálogo claro, atención directa y condiciones sin letras chiquitas."
          footer={<Stats />}
        />

        <div className="relative z-0 mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-none">
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute inset-0 rounded-full bg-electric/10 blur-3xl" />
            <RingText />
            <motion.div
              animate={reduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Mascot
                variant="main"
                label="Personaje oficial de NØVIX con visor y pasamontañas"
                className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
              />
            </motion.div>
            <CategoryCards reduced={!!reduced} />
          </div>
        </div>
      </div>

      <div className="container-nx relative flex items-center justify-between border-t border-line/60 py-4">
        <LiveTicker />
        <p className="hidden font-mono text-[0.55rem] uppercase tracking-[0.24em] text-bone/25 sm:block">
          Tu entretenimiento. Sin límites.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* E — NØVA, mascota de marca                                          */
/* ------------------------------------------------------------------ */

function VariantE() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Backdrop variant="b" />
      <div className="container-nx relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-16">
        <HeroCopy
          eyebrow={<Eyebrow label="NØVA · Mascota oficial" extra="Streaming · Música · Anime · Digital" />}
          title={
            <>
              <span className="block whitespace-nowrap">El entretenimiento</span>
              <span className="relative block whitespace-nowrap">
                no tiene <span className="text-acid">límites.</span>
                <span className="absolute -right-4 top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 bg-acid sm:block" />
              </span>
            </>
          }
          subtitle="Descubre una nueva forma de disfrutar tus plataformas y servicios digitales favoritos. Catálogo claro, atención directa y condiciones sin letras chiquitas."
          footer={<Stats />}
        />

        <div className="relative z-0 mx-auto w-full max-w-[340px] sm:max-w-[450px] lg:max-w-[520px]">
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute inset-0 rounded-full bg-neon/15 blur-3xl" />
            <div className="absolute inset-0 rounded-full bg-electric/10 blur-3xl" />
            <MascotNova
              reduced={!!reduced}
              label="NØVA, mascota oficial de NØVIX"
              className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
            />

            <motion.div
              animate={reduced ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="chamfer-sm absolute right-0 top-[2%] z-30 max-w-[200px] border border-electric/40 bg-void/95 px-3 py-2 shadow-[0_0_30px_-10px_rgba(0,217,255,0.6)]"
            >
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-electric">NØVA · En línea</p>
              <p className="mt-1 text-[0.8rem] leading-snug text-bone/85">¿Qué activamos hoy?</p>
            </motion.div>

            <div className="chamfer-sm absolute bottom-[8%] left-0 z-30 border border-acid/40 bg-void/95 px-3 py-2 shadow-[0_0_30px_-12px_rgba(244,114,182,0.55)]">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-acid/60 font-display text-sm text-acid">
                  Ø
                </span>
                <div>
                  <p className="font-display text-lg leading-none tracking-wide text-bone">NØVA</p>
                  <p className="mt-0.5 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-bone/45">
                    Tu copiloto digital
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HeroFooter />
    </section>
  );
}
