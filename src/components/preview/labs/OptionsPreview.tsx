"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { TextReveal } from "@/components/affectui/text-reveal";
import { NumberTicker } from "@/components/affectui/number-ticker";
import { ProgressTracker } from "@/components/affectui/progress-tracker";
import { RemotionStingPlayer } from "@/components/preview/labs/RemotionStingPlayer";

const PLANS = [
  { id: "streaming", label: "Streaming", name: "Combo pantalla", price: "$24.900", note: "2 pantallas · 30 días", accent: "#7C3AED" },
  { id: "music", label: "Música", name: "Spotify Premium", price: "$15.900", note: "Individual · 30 días", accent: "#06B6D4" },
  { id: "anime", label: "Anime", name: "Crunchyroll", price: "$12.900", note: "Mega Fan · 30 días", accent: "#F472B6" },
] as const;

const STEPS = [
  { id: "pedido", label: "Pedido recibido", done: true },
  { id: "pago", label: "Pago validado", done: true },
  { id: "activacion", label: "Activando señal" },
  { id: "listo", label: "Listo para ver" },
];

const OPTIONS = [
  {
    id: "01",
    title: "Movimiento fino",
    repo: "Motion",
    tag: "Riesgo bajo",
    summary: "La tienda se siente más viva, pero no cambia su estructura.",
    changes: ["Entrada del hero con spring", "Cambio de plan con layout", "Hover y botón magnético en catálogo"],
    ideal: "Si quieres una mejora visible sin tocar la identidad actual.",
  },
  {
    id: "02",
    title: "Seguimiento affectUI",
    repo: "affectUI",
    tag: "Impacto directo",
    summary: "El estado del pedido pasa a ser una pieza clara y fácil de leer.",
    changes: ["Progreso de activación interactivo", "Total animado con NumberTicker", "Texto que aparece al hacer scroll"],
    ideal: "Si quieres mejorar la confianza después de comprar.",
  },
  {
    id: "03",
    title: "Marca en video",
    repo: "Remotion",
    tag: "Impacto alto",
    summary: "Una pieza de marca en movimiento para el hero o para redes.",
    changes: ["Logo sting de 6 segundos", "Versión vertical para Reels", "Explicador de activación"],
    ideal: "Si quieres una campaña o una intro memorable.",
  },
  {
    id: "04",
    title: "Combo por capas",
    repo: "Motion + affectUI + Remotion",
    tag: "Recomendado",
    summary: "Cada librería en su lugar: movimiento, estados y marca.",
    changes: ["Motion en hero y catálogo", "affectUI en Seguimiento", "Remotion en la sección de marca"],
    ideal: "Si quieres la versión completa, aplicada por etapas.",
  },
] as const;

function OptionHeader({ option }: { option: (typeof OPTIONS)[number] }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div>
        <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">
          Opción {option.id} / {option.repo}
        </p>
        <h2 className="mt-2 font-display text-[clamp(2.1rem,4.2vw,3.6rem)] uppercase leading-none">{option.title}</h2>
        <p className="mt-3 max-w-xl text-[0.8rem] leading-relaxed text-muted">{option.summary}</p>
      </div>
      <span className="border border-acid/40 bg-acid/10 px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-acid">
        {option.tag}
      </span>
    </div>
  );
}

function OptionMeta({ option }: { option: (typeof OPTIONS)[number] }) {
  return (
    <div className="mt-5 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
      <div>
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Qué cambia</p>
        <ul className="mt-2 space-y-1.5">
          {option.changes.map((change) => (
            <li key={change} className="flex gap-2 text-[0.72rem] leading-relaxed text-muted">
              <span className="mt-[0.36rem] h-1 w-1 shrink-0 bg-acid" />
              {change}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Ideal si</p>
        <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">{option.ideal}</p>
      </div>
    </div>
  );
}

function MagneticMini() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18 });
  const sy = useSpring(y, { stiffness: 180, damping: 18 });

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.16);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
  }

  return (
    <motion.button
      type="button"
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className="inline-flex h-10 items-center gap-2 bg-electric px-4 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-white"
    >
      Elegir plan
      <Icon name="arrowRight" size={12} />
    </motion.button>
  );
}

function MotionOption() {
  const reduce = useReducedMotion();
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("streaming");
  const active = PLANS.find((item) => item.id === plan) ?? PLANS[0];

  return (
    <div className="overflow-hidden border border-line bg-void p-3 sm:p-5">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <Logo variant="compact" className="text-bone" />
        <div className="flex items-center gap-3 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted">
          <span>Catálogo</span>
          <span className="hidden sm:inline">Streaming</span>
          <span className="text-electric">Carrito</span>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative overflow-hidden bg-bone p-5 text-void sm:p-6">
          <div className="chrome-grid absolute inset-0 opacity-15" />
          <div className="relative">
            <p className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-acid">En vivo · versión 2.0</p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 max-w-sm font-display text-[clamp(1.8rem,3.2vw,2.8rem)] uppercase leading-[0.86]"
            >
              Tu entretenimiento,
              <br />
              <span className="text-acid italic">versión 2.0.</span>
            </motion.p>
            <p className="mt-3 max-w-sm text-[0.68rem] leading-relaxed text-void/40">
              Streaming, música y anime con activación humana.
            </p>
            <div className="mt-4">
              <MagneticMini />
            </div>
          </div>
        </div>

        <div className="border border-line bg-surface p-3">
          <div className="grid grid-cols-3 gap-1 border border-line bg-void p-1">
            {PLANS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPlan(item.id)}
                className={`relative px-1.5 py-2 font-mono text-[0.38rem] uppercase tracking-[0.1em] transition-colors ${
                  plan === item.id ? "text-void" : "text-muted hover:text-bone"
                }`}
              >
                {plan === item.id && (
                  <motion.span layoutId="mini-plan-tab" className="absolute inset-0 bg-bone" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-electric">Plan / {active.label}</p>
                  <p className="mt-1.5 font-display text-[1.55rem] uppercase leading-none">{active.name}</p>
                </div>
                <span className="h-7 w-7 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${active.accent})` }} />
              </div>
              <p className="mt-3 font-display text-xl leading-none text-acid">{active.price}</p>
              <p className="mt-1 text-[0.62rem] text-muted">{active.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function AffectOption() {
  return (
    <div className="overflow-hidden border border-line bg-bone p-4 text-void sm:p-6">
      <div className="flex items-center justify-between border-b border-void/15 pb-3">
        <div className="flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">04 / Seguimiento</p>
        </div>
        <span className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-void/30">affectUI · live</span>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_340px] lg:items-center">
        <div>
          <TextReveal
            as="h3"
            text="Tu pedido, paso a paso."
            by="word"
            stagger={40}
            className="max-w-md font-display text-[clamp(1.7rem,3.2vw,2.8rem)] uppercase leading-[0.9] text-void"
          />
          <p className="mt-3 max-w-md text-[0.7rem] leading-relaxed text-void/40">
            El folio, el total y la activación se entienden de un vistazo.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="border border-void/15 bg-[#111114] p-3">
              <p className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-void/35">Total</p>
              <NumberTicker
                value={24900}
                locale="es-CO"
                format={{ style: "currency", currency: "COP", maximumFractionDigits: 0 }}
                className="mt-1 font-display text-[1.7rem] leading-none text-void"
              />
            </div>
            <div className="border border-void/15 bg-[#111114] p-3">
              <p className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-void/35">Folio</p>
              <p className="mt-1 font-display text-[1.7rem] uppercase leading-none text-void">NX-8F2K</p>
            </div>
          </div>
        </div>

        <div className="[&_.ui-progress]:max-w-none">
          <ProgressTracker title="Activación" steps={STEPS} autoPlay={false} />
        </div>
      </div>
    </div>
  );
}

function RemotionOption() {
  return (
    <div className="grid gap-4 border border-line bg-bone p-4 text-void sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div className="border border-void/15 bg-[#111114] p-2">
        <RemotionStingPlayer />
      </div>
      <div>
        <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">Pieza / NØVIX señal</p>
        <h3 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,3rem)] uppercase leading-none">6 segundos de marca.</h3>
        <p className="mt-3 max-w-md text-[0.74rem] leading-relaxed text-void/40">
          Logo sting para el hero, versión vertical para Reels y explicador de activación. En la web corre con
          @remotion/player; el render final sale a MP4.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Logo sting", "Reel 9:16", "Explicador"].map((item) => (
            <span key={item} className="border border-void/15 px-2.5 py-2 font-mono text-[0.38rem] uppercase tracking-[0.1em] text-void/45">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ComboOption() {
  return (
    <div className="overflow-hidden border border-line bg-void p-3 sm:p-5">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <Logo variant="compact" className="text-bone" />
        <span className="font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted">home / 3 capas</span>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden bg-bone p-5 text-void">
          <div className="chrome-grid absolute inset-0 opacity-15" />
          <div className="relative">
            <p className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-acid">Motion · hero</p>
            <p className="mt-2 font-display text-[clamp(1.6rem,3vw,2.5rem)] uppercase leading-[0.88]">
              La señal,
              <br />
              <span className="text-acid italic">sin ruido.</span>
            </p>
            <div className="mt-3 flex gap-1">
              {PLANS.map((plan, index) => (
                <span key={plan.id} className={`h-1 flex-1 ${index === 0 ? "bg-acid" : "bg-void/15"}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#111114] p-4 text-void">
          <div className="flex items-center justify-between border-b border-void/15 pb-2">
            <p className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-void/55">affectUI · seguimiento</p>
            <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[0.34rem] uppercase tracking-[0.1em] text-void/35">
            <span>Activación</span>
            <span>2 / 4</span>
          </div>
          <div className="mt-2 h-1.5 bg-void/10">
            <div className="h-full w-1/2 bg-acid" />
          </div>
          <div className="mt-3 space-y-2">
            {STEPS.map((step) => (
              <div key={step.id} className="flex items-center gap-2 text-[0.56rem] text-void/45">
                <span className={`flex h-3 w-3 items-center justify-center rounded-full border text-[0.3rem] ${step.done ? "border-electric bg-electric text-white" : "border-void/25"}`}>
                  {step.done ? "✓" : ""}
                </span>
                {step.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr]">
        <div className="border border-void/15 bg-[#111114] p-3 text-void">
          <p className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-acid">Remotion · marca</p>
          <div className="mt-2 flex items-center justify-between">
            <p className="font-display text-lg uppercase leading-none">NØVIX / 6 s</p>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-void/20 text-[0.5rem] text-void/60">▶</span>
          </div>
        </div>
        <div className="border border-line bg-surface p-3">
          <p className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-muted">Resultado</p>
          <p className="mt-1.5 text-[0.62rem] leading-relaxed text-muted">Movimiento, estados claros y una marca que se recuerda.</p>
        </div>
      </div>
    </div>
  );
}

const VISUALS = {
  "01": MotionOption,
  "02": AffectOption,
  "03": RemotionOption,
  "04": ComboOption,
} as const;

export function OptionsPreview() {
  const reduce = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-void text-bone">
      <header className="sticky top-0 z-50 border-b border-line bg-void/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-bone" />
            <span className="hidden font-mono text-[0.46rem] uppercase tracking-[0.14em] text-muted sm:inline">4 opciones</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.42rem] uppercase tracking-[0.12em]">
            <Link href="/preview/labs" className="text-muted hover:text-bone">Ver laboratorio</Link>
            <Link href="/" className="text-muted hover:text-bone">Home →</Link>
          </div>
        </div>
      </header>

      <section ref={topRef} className="relative overflow-hidden bg-bone px-5 py-14 text-void lg:px-8 lg:py-20">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">Laboratorio / decide</p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-4xl font-display text-[clamp(2.7rem,6vw,6rem)] uppercase leading-[0.84]"
          >
            4 formas de
            <br />
            <span className="italic text-acid">aplicarlo.</span>
          </motion.h1>
          <p className="mt-4 max-w-xl text-[0.86rem] leading-relaxed text-void/45">
            Cada opción muestra cómo se vería en la tienda. Elige una y la aplico al home; las otras quedan como
            alternativas.
          </p>

          <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {OPTIONS.map((option) => (
              <a key={option.id} href={`#opcion-${option.id}`} className="group border border-void/15 bg-[#111114] p-4 transition-colors hover:border-acid/50">
                <div className="flex items-center justify-between font-mono text-[0.38rem] uppercase tracking-[0.12em] text-void/35">
                  <span>{option.id}</span>
                  <span className="text-acid">{option.repo}</span>
                </div>
                <p className="mt-3 font-display text-[1.4rem] uppercase leading-none text-void group-hover:text-acid">{option.title}</p>
                <p className="mt-2 text-[0.62rem] leading-relaxed text-void/35">{option.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <nav className="sticky top-[57px] z-40 border-b border-line bg-void/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1280px] gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {OPTIONS.map((option) => (
            <a key={option.id} href={`#opcion-${option.id}`} className="shrink-0 border border-line px-3 py-2 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-muted transition hover:border-electric hover:text-bone">
              {option.id} · {option.title}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-14">
        {OPTIONS.map((option) => {
          const Visual = VISUALS[option.id];
          return (
            <section key={option.id} id={`opcion-${option.id}`} className="scroll-mt-32 border-b border-line py-10 first:pt-0 last:border-b-0">
              <OptionHeader option={option} />
              <div className="mt-6">
                <Visual />
              </div>
              <OptionMeta option={option} />
            </section>
          );
        })}

        <div className="mt-8 flex flex-col gap-5 border border-acid/50 bg-acid/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">Tu decisión</p>
            <p className="mt-2 max-w-2xl text-[0.82rem] leading-relaxed text-bone">
              Dime <strong>01, 02, 03 o 04</strong>. Aplico la opción al home, verifico lint, typecheck, build y HTTP
              200, y hago el deploy final.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-bone px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone transition hover:bg-bone hover:text-void"
          >
            Volver al home
            <Icon name="arrowRight" size={13} />
          </Link>
        </div>
      </main>
    </div>
  );
}
