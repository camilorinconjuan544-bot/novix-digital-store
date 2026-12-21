"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { TextReveal } from "@/components/affectui/text-reveal";
import { NumberTicker } from "@/components/affectui/number-ticker";
import { ProgressTracker } from "@/components/affectui/progress-tracker";
import { RemotionStingPlayer } from "@/components/preview/labs/RemotionStingPlayer";

const PLANS = [
  { id: "streaming", label: "Streaming", name: "Combo pantalla", price: "$24.900", note: "2 pantallas · 30 días · activación asistida", accent: "#7C3AED" },
  { id: "music", label: "Música", name: "Spotify Premium", price: "$15.900", note: "Individual · 30 días · sin contraseñas", accent: "#06B6D4" },
  { id: "anime", label: "Anime", name: "Crunchyroll", price: "$12.900", note: "Mega Fan · 30 días · soporte humano", accent: "#F472B6" },
] as const;

const STEPS = [
  { id: "pedido", label: "Pedido recibido", done: true },
  { id: "pago", label: "Pago validado", done: true },
  { id: "activacion", label: "Activando señal" },
  { id: "listo", label: "Listo para ver" },
];

const PLACES = [
  {
    repo: "motiondivision/motion",
    tag: "Motion",
    title: "Movimiento de producto",
    places: ["Hero y entrada de secciones", "Catálogo: filtros y cambio de plan", "Carrito y checkout", "Admin: filas, estados y paneles"],
    note: "Ya hay `framer-motion`; la migración a `motion/react` es directa.",
  },
  {
    repo: "flohoeller/affectui",
    tag: "affectUI",
    title: "UI para estados y agentes",
    places: ["Seguimiento: progreso y números", "Admin: tool calls y aprobaciones", "Checkout: formularios y OTP", "Catálogo: recomendaciones y filtros"],
    note: "Componentes de un archivo, MIT; ya integré tres en esta propuesta.",
  },
  {
    repo: "haidrrrry/claude-remotion-skill",
    tag: "Remotion",
    title: "Video de marca",
    places: ["Intro del hero y pantalla de marca", "Reels / TikTok de planes", "Explicadores de activación", "Ads y portadas animadas"],
    note: "Composición en vivo con @remotion/player; el render final sale a MP4.",
  },
];

function MagneticButton() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 180, damping: 18, mass: 0.35 });

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  }

  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href="#donde"
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x: sx, y: sy }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className="group inline-flex h-12 items-center gap-2 bg-bone px-6 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-void transition-colors hover:bg-electric"
    >
      Ver dónde aplicarlo
      <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
    </motion.a>
  );
}

function MotionDemo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const scaleX = useTransform(smooth, [0, 1], [0, 1]);
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("streaming");
  const active = PLANS.find((item) => item.id === plan) ?? PLANS[0];

  return (
    <section ref={ref} id="motion" className="relative scroll-mt-24 overflow-hidden bg-surface px-5 py-16 lg:px-8 lg:py-24">
      <motion.div className="absolute left-0 top-0 h-1 w-full origin-left bg-acid" style={{ scaleX }} />
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">01 / Motion</p>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none"
            >
              La señal se mueve.
            </motion.h2>
          </div>
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
            scroll · layout · spring · hover
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="flex flex-col justify-between border border-line bg-void p-6 sm:p-8">
            <div>
              <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-electric">Demostración</p>
              <h3 className="mt-3 max-w-sm font-display text-[clamp(1.9rem,3.4vw,3rem)] uppercase leading-[0.92]">
                Un cambio de plan
                <br />
                <span className="italic text-acid">sin fricción.</span>
              </h3>
              <p className="mt-4 max-w-md text-[0.8rem] leading-relaxed text-muted">
                La pestaña activa viaja, el contenido entra con spring y el botón responde al puntero. Todo respeta
                <span className="text-bone"> prefers-reduced-motion</span>.
              </p>
            </div>
            <div className="mt-8">
              <MagneticButton />
            </div>
          </div>

          <div className="border border-line bg-void p-4 sm:p-6">
            <div className="grid grid-cols-3 gap-1 border border-line bg-surface p-1">
              {PLANS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPlan(item.id)}
                  className={`relative px-2 py-2.5 font-mono text-[0.44rem] uppercase tracking-[0.12em] transition-colors ${
                    plan === item.id ? "text-void" : "text-muted hover:text-bone"
                  }`}
                >
                  {plan === item.id && (
                    <motion.span
                      layoutId="plan-tab"
                      className="absolute inset-0 bg-bone"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="relative mt-4 min-h-[220px] overflow-hidden border border-line bg-surface p-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-electric">Plan / {active.label}</p>
                      <p className="mt-2 font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-none">{active.name}</p>
                    </div>
                    <span className="h-10 w-10 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${active.accent})` }} />
                  </div>
                  <p className="mt-4 font-display text-3xl leading-none text-acid">{active.price}</p>
                  <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">{active.note}</p>
                  <div className="mt-5 flex items-center gap-2 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
                    <span className="pulse-dot h-1.5 w-1.5 bg-electric" />
                    Disponible ahora
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted">
              <span>motion/react · layoutId</span>
              <span>01 / 03</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AffectDemo() {
  return (
    <section id="affectui" className="scroll-mt-24 bg-void px-5 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">02 / affectUI</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Estados que se leen.
            </h2>
          </div>
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
            text reveal · number ticker · progress
          </span>
        </div>

        <div className="mt-8 grid gap-6 border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[1fr_360px] lg:items-center">
          <div>
            <TextReveal
              as="h3"
              text="Tu pedido, paso a paso."
              by="word"
              stagger={45}
              className="max-w-xl font-display text-[clamp(2rem,3.8vw,3.4rem)] uppercase leading-[0.92] text-bone"
            />
            <p className="mt-4 max-w-lg text-[0.82rem] leading-relaxed text-muted">
              affectUI pone el estado en primer plano: el folio, el monto y la activación se entienden sin explicar
              la interfaz. Estos son componentes reales del repo, no capturas.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="border border-line bg-void p-4">
                <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Total del pedido</p>
                <NumberTicker
                  value={24900}
                  locale="es-CO"
                  format={{ style: "currency", currency: "COP", maximumFractionDigits: 0 }}
                  className="mt-2 font-display text-[2.2rem] leading-none text-bone"
                />
                <p className="mt-2 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-electric">Combo pantalla · 30 días</p>
              </div>
              <div className="border border-line bg-void p-4">
                <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Folio</p>
                <p className="mt-2 font-display text-[2.2rem] uppercase leading-none text-bone">NX-8F2K</p>
                <p className="mt-2 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-acid">Pago validado</p>
              </div>
            </div>

            <p className="mt-4 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-muted">
              affectUI · MIT · componentes de un archivo
            </p>
          </div>

          <ProgressTracker title="Activación" steps={STEPS} autoPlay={false} className="max-w-none" />
        </div>
      </div>
    </section>
  );
}

function RemotionDemo() {
  return (
    <section id="remotion" className="relative overflow-hidden bg-bone px-5 py-16 text-void lg:px-8 lg:py-24">
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-void/15 pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">03 / Remotion</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              La marca en movimiento.
            </h2>
          </div>
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-void/35">
            1080 × 1080 · 6 s · 30 fps · loop
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="border border-void/15 bg-[#111114] p-2">
              <RemotionStingPlayer />
            </div>
            <p className="mt-3 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-void/30">
              @remotion/player · composición en vivo
            </p>
          </div>
          <div>
            <p className="max-w-lg text-[0.84rem] leading-relaxed text-void/45">
              Una pieza de 6 segundos con las reglas del skill: springs, entrada por propiedades, capas de fondo,
              grano, viñeta y micro-movimiento. Sirve como intro de marca, Reel o explicador de activación.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Logo sting", "Reels 9:16", "Explicador de plan", "Ads / portadas"].map((item) => (
                <li key={item} className="flex items-center gap-2 border border-void/15 px-3 py-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-void/60">
                  <span className="h-1.5 w-1.5 bg-acid" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-void/30">
              haidrrrry/claude-remotion-skill · MIT · el render final se exporta a MP4
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Places() {
  return (
    <section id="donde" className="scroll-mt-24 bg-surface px-5 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">04 / Dónde</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Dónde lo usaría.
            </h2>
          </div>
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
            propuesta · no aplicado todavía
          </span>
        </div>

        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {PLACES.map((item, index) => (
            <div key={item.repo} className="flex flex-col border border-line bg-void p-5">
              <div className="flex items-center justify-between font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
                <span>{String(index + 1).padStart(2, "0")} / {item.tag}</span>
                <a href={`https://github.com/${item.repo}`} target="_blank" rel="noopener noreferrer" className="text-electric hover:text-acid">
                  repo ↗
                </a>
              </div>
              <h3 className="mt-4 font-display text-[1.7rem] uppercase leading-none">{item.title}</h3>
              <ul className="mt-4 space-y-2">
                {item.places.map((place) => (
                  <li key={place} className="flex gap-2 text-[0.72rem] leading-relaxed text-muted">
                    <span className="mt-[0.38rem] h-1 w-1 shrink-0 bg-acid" />
                    {place}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 font-mono text-[0.4rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 border border-acid/50 bg-acid/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">Siguiente paso</p>
            <p className="mt-2 max-w-2xl text-[0.82rem] leading-relaxed text-bone">
              Esto es una propuesta visual, no está aplicado al home. Si apruebas, elijo los lugares exactos y hago
              el deploy de producción.
            </p>
          </div>
          <a
            href="https://novix-digital-store.vercel.app/"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-bone px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone transition hover:bg-bone hover:text-void"
          >
            Ver home actual
            <Icon name="arrowRight" size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function LabsPreview() {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-void text-bone">
      <header className="sticky top-0 z-50 border-b border-line bg-void/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-bone" />
            <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted sm:inline">
              laboratorio · 3 repos
            </span>
          </div>
          <nav className="order-3 flex w-full gap-4 overflow-x-auto font-mono text-[0.44rem] uppercase tracking-[0.12em] text-muted sm:order-2 sm:w-auto">
            <a href="#motion" className="shrink-0 hover:text-bone">Motion</a>
            <a href="#affectui" className="shrink-0 hover:text-bone">affectUI</a>
            <a href="#remotion" className="shrink-0 hover:text-bone">Remotion</a>
            <a href="#donde" className="shrink-0 hover:text-bone">Dónde</a>
          </nav>
          <div className="order-2 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] sm:order-3">
            <Link href="/preview/labs/opciones" className="text-acid hover:text-bone">
              4 opciones →
            </Link>
            <Link href="/preview/labs/faq" className="text-acid hover:text-bone">
              FAQ →
            </Link>
            <Link href="/preview/labs/header" className="text-acid hover:text-bone">
              Header →
            </Link>
            <Link href="/preview/labs/header-colors" className="text-acid hover:text-bone">
              Header colors →
            </Link>
            <Link href="/preview/labs/como-colors" className="text-acid hover:text-bone">
              Cómo funciona colors →
            </Link>
            <Link href="/preview/labs/logos" className="text-acid hover:text-bone">
              Logos 08 →
            </Link>
            <Link href="/preview/labs/logos-09" className="text-acid hover:text-bone">
              Logos 09 →
            </Link>
            <Link href="/preview/labs/logos-10" className="text-acid hover:text-bone">
              Logos 10 →
            </Link>
            <Link href="/preview/labs/logos-11" className="text-acid hover:text-bone">
              Logos 11 →
            </Link>
            <Link href="/preview/labs/logos-12" className="text-acid hover:text-bone">
              Logos 12 →
            </Link>
            <Link href="/preview/labs/logos-13" className="text-acid hover:text-bone">
              Logos 13 →
            </Link>
            <Link href="/preview/labs/logos-14" className="text-acid hover:text-bone">
              Logos 14 →
            </Link>
            <Link href="/" className="text-muted hover:text-bone">
              Volver al home →
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-bone px-5 pb-16 pt-16 text-void lg:px-8 lg:pb-24 lg:pt-24">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-[1280px]">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid"
          >
            Laboratorio / propuesta
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,6.4rem)] uppercase leading-[0.84] tracking-[-0.02em]"
          >
            Tres capas.
            <br />
            <span className="italic text-acid">Una tienda más viva.</span>
          </motion.h1>
          <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-void/45">
            Motion para el movimiento, affectUI para los estados y Remotion para la marca en video. Esta página
            muestra cómo se verían juntos en NØVIX.
          </p>

          <div className="mt-9 grid gap-2 sm:grid-cols-3">
            {[
              { n: "01", name: "Motion", text: "Springs, layout y scroll" },
              { n: "02", name: "affectUI", text: "Estados legibles y componentes" },
              { n: "03", name: "Remotion", text: "Video de marca en vivo" },
            ].map((item) => (
              <div key={item.n} className="border border-void/15 bg-[#111114] p-4">
                <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">{item.n}</p>
                <p className="mt-2 font-display text-[1.35rem] uppercase leading-none text-void">{item.name}</p>
                <p className="mt-2 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-void/35">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MotionDemo />
      <AffectDemo />
      <RemotionDemo />
      <Places />
    </div>
  );
}
