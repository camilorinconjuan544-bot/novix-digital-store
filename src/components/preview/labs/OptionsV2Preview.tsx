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
import { MascotSignal } from "@/components/brand/MascotSignal";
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

const DIRECTIONS = [
  {
    id: "01",
    repo: "Motion",
    title: "Cine cromado",
    tag: "Dirección A",
    summary: "El home como una película: capas, profundidad y tipografía que se mueve con el scroll.",
    bullets: ["Hero con parallax y tilt", "Cambio de plan con layout", "Catálogo con entrada escalonada"],
    note: "Para que la marca se sienta cara antes de leer una sola línea.",
  },
  {
    id: "02",
    repo: "affectUI",
    title: "HUD de señal",
    tag: "Dirección B",
    summary: "El seguimiento deja de ser un formulario y se convierte en una consola de estado.",
    bullets: ["Radar de activación", "Progreso interactivo", "Total y folio con odómetro"],
    note: "Para que el cliente sienta que su pedido está bajo control.",
  },
  {
    id: "03",
    repo: "Remotion",
    title: "Transmisión NØVA",
    tag: "Dirección C",
    summary: "Una señal de video con estética de broadcast: monitor, teléfono y lower thirds.",
    bullets: ["Logo sting en vivo", "Versión vertical", "Ticker de planes"],
    note: "Para lanzamientos, Reels y una marca que se recuerde.",
  },
  {
    id: "04",
    repo: "Motion + affectUI + Remotion",
    title: "Toma total",
    tag: "Dirección D",
    summary: "Las tres capas dentro de un mismo home: cine, consola y transmisión.",
    bullets: ["Hero cromado", "Seguimiento HUD", "Bloque de marca en video"],
    note: "La versión completa, aplicada por etapas para no romper conversión.",
  },
] as const;

const HUD_CSS = `
.affect-hud .ui-progress {
  --ui-pg-card: #0b0b0e;
  --ui-pg-line: rgba(230,232,238,.16);
  --ui-pg-ink: #e6e8ee;
  --ui-pg-muted: rgba(230,232,238,.4);
  --ui-pg-ring: rgba(230,232,238,.45);
  --ui-pg-track: rgba(230,232,238,.12);
  --ui-pg-hover: rgba(230,232,238,.06);
  --ui-pg-focus: rgba(244,114,182,.65);
  border-radius: 0;
  box-shadow: none;
  max-width: none;
}
.affect-hud .ui-progress__title {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.affect-hud .ui-progress__count {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: .1em;
}
.affect-hud .ui-progress__bar { border-radius: 0; height: 6px; }
.affect-hud .ui-progress__fill { background: #F472B6; }
.affect-hud .ui-progress__step { font-size: 12px; }
.affect-hud .ui-progress__check { border-color: rgba(230,232,238,.25); }
.affect-hud .ui-progress__step[aria-checked="true"] .ui-progress__check { background: #7C3AED; border-color: #7C3AED; }
`;

function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 22 });
  const sry = useSpring(ry, { stiffness: 160, damping: 22 });

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rx.set(((event.clientY - rect.top) / rect.height - 0.5) * -7);
    ry.set(((event.clientX - rect.left) / rect.width - 0.5) * 9);
  }

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        onPointerMove={move}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

function Marquee({ items, className = "", reverse = false }: { items: string[]; className?: string; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`flex w-max ${reverse ? "marquee-track-slow [animation-direction:reverse]" : "marquee-track"}`}>
        {list.map((item, index) => (
          <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-5 px-5 font-mono text-[0.46rem] uppercase tracking-[0.2em]">
            {item}
            <span className="text-acid">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function MiniButton({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-9 items-center gap-2 bg-acid px-4 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-bone">
      {children}
      <Icon name="arrowRight" size={11} />
    </span>
  );
}

function CineStage() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const orbY = useTransform(smooth, [0, 1], [60, -50]);
  const cardY = useTransform(smooth, [0, 1], [-30, 45]);
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("streaming");
  const active = PLANS.find((item) => item.id === plan) ?? PLANS[0];

  return (
    <div ref={ref} className="relative">
      <Tilt className="relative">
        <div className="relative aspect-[16/11] min-h-[430px] overflow-hidden border border-white/10 bg-[#08080a] text-void shadow-[0_40px_120px_-40px_rgba(124,58,237,.55)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(124,58,237,.3),transparent_34%),radial-gradient(circle_at_85%_80%,rgba(6,182,212,.2),transparent_32%),radial-gradient(circle_at_55%_50%,rgba(244,114,182,.12),transparent_36%)]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(230,232,238,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(230,232,238,.12)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
          <div
            className="pointer-events-none absolute -left-4 top-1/2 select-none font-display text-[15rem] leading-none text-transparent opacity-25 [transform:translateY(-50%)]"
            style={{ WebkitTextStroke: "1px rgba(230,232,238,.18)" }}
          >
            NØVIX
          </div>

          <motion.div
            style={{ y: orbY }}
            className="chrome-orb absolute right-[8%] top-[12%] h-32 w-32 rounded-full sm:h-44 sm:w-44"
          />
          <div className="absolute right-[12%] top-[16%] h-32 w-32 rounded-full bg-electric/20 blur-3xl sm:h-44 sm:w-44" />

          <div className="absolute left-6 top-6 z-10 sm:left-8 sm:top-8">
            <div className="flex items-center gap-2 font-mono text-[0.4rem] uppercase tracking-[0.18em] text-acid">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              12 · Cromo / en vivo
            </div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-[10ch] font-display text-[clamp(2.3rem,5.2vw,5.2rem)] uppercase leading-[0.82]"
            >
              La señal
              <br />
              <span className="text-acid italic">sin ruido.</span>
            </motion.p>
            <p className="mt-4 max-w-[28ch] text-[0.7rem] leading-relaxed text-void/40">
              Streaming, música y anime. La marca se mueve antes de que el cliente haga scroll.
            </p>
            <div className="mt-5">
              <MiniButton>Entrar al catálogo</MiniButton>
            </div>
          </div>

          <motion.div style={{ y: cardY }} className="absolute bottom-8 right-6 w-[220px] sm:bottom-10 sm:right-8 sm:w-[260px]">
            <div className="border border-white/15 bg-[#111114]/90 p-3 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-void/35">
                <span>Plan / {active.label}</span>
                <span className="text-acid">live</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="mt-2 font-display text-[1.55rem] uppercase leading-none">{active.name}</p>
                  <p className="mt-2 font-display text-xl leading-none text-acid">{active.price}</p>
                  <p className="mt-1 font-mono text-[0.38rem] uppercase tracking-[0.1em] text-void/35">{active.note}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-3 flex gap-1">
                {PLANS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlan(item.id)}
                    className={`relative h-1 flex-1 transition-colors ${plan === item.id ? "bg-acid" : "bg-void/15"}`}
                    aria-label={`Ver ${item.label}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/35 backdrop-blur-md">
            <Marquee items={["Streaming", "Música", "Anime", "Digital", "Combos", "Activación humana"]} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,.18)_51%)] bg-[length:100%_4px] opacity-25" />
        </div>
      </Tilt>
      <p className="mt-3 text-right font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted">Motion · parallax / tilt / layout</p>
    </div>
  );
}

function HudStage() {
  return (
    <div className="affect-hud relative overflow-hidden border border-white/10 bg-[#08080a] p-4 text-void shadow-[0_40px_120px_-40px_rgba(6,182,212,.35)] sm:p-6">
      <style href="v2-affect-hud" precedence="default">{HUD_CSS}</style>
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(230,232,238,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(230,232,238,.09)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-void/15 pb-3">
          <div className="flex items-center gap-2">
            <span className="pulse-dot h-2 w-2 bg-acid" />
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-acid">Order signal / NX-8F2K</p>
          </div>
          <p className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-void/30">live · 42 ms</p>
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col justify-between border border-void/15 bg-[#0d0d10] p-4">
            <div>
              <p className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-void/35">Señal</p>
              <div className="relative mx-auto mt-3 h-40 w-40 rounded-full border border-void/15">
                <div className="absolute inset-4 rounded-full border border-void/10" />
                <div className="absolute inset-8 rounded-full border border-void/10" />
                <div className="absolute inset-0 animate-spin rounded-full [animation-duration:4s] [background:conic-gradient(from_0deg,rgba(244,114,182,.4),transparent_32%)]" />
                <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid shadow-[0_0_18px_#F472B6]" />
                <div className="absolute left-1/2 top-[22%] h-1/2 w-px origin-bottom -translate-x-1/2 bg-gradient-to-t from-acid/70 to-transparent" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="border border-void/10 p-2">
                <p className="font-mono text-[0.32rem] uppercase tracking-[0.1em] text-void/30">Latencia</p>
                <p className="mt-1 font-mono text-[0.7rem] text-void/70">42 ms</p>
              </div>
              <div className="border border-void/10 p-2">
                <p className="font-mono text-[0.32rem] uppercase tracking-[0.1em] text-void/30">Señal</p>
                <p className="mt-1 font-mono text-[0.7rem] text-acid">98%</p>
              </div>
            </div>
          </div>

          <div>
            <TextReveal
              as="h3"
              text="Señal activa."
              by="word"
              stagger={50}
              className="font-display text-[clamp(2.2rem,4vw,3.6rem)] uppercase leading-[0.86] text-void"
            />
            <p className="mt-2 max-w-sm text-[0.7rem] leading-relaxed text-void/40">
              El folio, el monto y la activación viven en una sola consola. affectUI hace el estado legible.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div className="border border-void/15 bg-[#0d0d10] p-3">
                <p className="font-mono text-[0.32rem] uppercase tracking-[0.12em] text-void/30">Total</p>
                <NumberTicker
                  value={24900}
                  locale="es-CO"
                  format={{ style: "currency", currency: "COP", maximumFractionDigits: 0 }}
                  className="mt-1 font-display text-[1.7rem] leading-none text-void"
                />
              </div>
              <div className="border border-void/15 bg-[#0d0d10] p-3">
                <p className="font-mono text-[0.32rem] uppercase tracking-[0.12em] text-void/30">Folio</p>
                <p className="mt-1 font-display text-[1.7rem] uppercase leading-none text-void">NX-8F2K</p>
              </div>
            </div>
            <div className="mt-3">
              <ProgressTracker title="Activación" steps={STEPS} autoPlay={false} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-void/15 pt-3 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-void/30">
          <span>affectUI · progress / ticker / reveal</span>
          <span className="text-acid">señal estable</span>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,.22)_51%)] bg-[length:100%_4px] opacity-30" />
    </div>
  );
}

function BroadcastStage() {
  return (
    <div className="relative overflow-hidden border border-white/10 bg-[#08080a] p-4 text-void shadow-[0_40px_120px_-40px_rgba(244,114,182,.35)] sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(244,114,182,.2),transparent_30%),radial-gradient(circle_at_15%_80%,rgba(6,182,212,.18),transparent_34%)]" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-void/15 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-acid shadow-[0_0_14px_#F472B6]" />
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-acid">NØVIX / transmisión</p>
          </div>
          <p className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-void/30">00:00:06:12 · 30 fps</p>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div className="relative aspect-video overflow-hidden border border-void/15 bg-black">
            <div className="absolute inset-0 flex flex-col justify-between p-5">
              <div className="flex items-center justify-between font-mono text-[0.34rem] uppercase tracking-[0.14em] text-void/35">
                <span>MASTER / 16:9</span>
                <span className="text-acid">ON AIR</span>
              </div>
              <div>
                <p className="font-display text-[clamp(2.4rem,5vw,5rem)] uppercase leading-[0.8] text-void">
                  NØVIX
                  <br />
                  <span className="text-acid italic">señal.</span>
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="h-px w-20 bg-acid" />
                  <span className="font-mono text-[0.36rem] uppercase tracking-[0.16em] text-void/40">La marca en movimiento</span>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div className="border-l border-acid pl-3">
                  <p className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-acid">Lower third</p>
                  <p className="mt-1 font-display text-lg uppercase leading-none">Tú eliges qué ver.</p>
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
                    <span key={bar} className="w-1 bg-acid/50" style={{ height: 6 + ((bar * 7) % 22) }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,.2)_51%)] bg-[length:100%_4px] opacity-30" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,.55))]" />
          </div>

          <div className="mx-auto w-[200px] rounded-[2rem] border border-void/20 bg-[#050506] p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]">
            <div className="relative flex aspect-[9/16] items-center overflow-hidden rounded-[1.45rem] bg-black">
              <div className="w-full scale-[1.02]">
                <RemotionStingPlayer controls={false} />
              </div>
              <div className="absolute left-3 top-3 flex items-center gap-1.5 font-mono text-[0.3rem] uppercase tracking-[0.12em] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                9:16
              </div>
              <div className="absolute bottom-3 left-3 right-3 border-t border-white/20 pt-2 font-mono text-[0.3rem] uppercase tracking-[0.1em] text-white/60">
                Reel / NØVIX
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-void/15 pt-2">
          <Marquee items={["Logo sting", "Reels 9:16", "Explicador de plan", "Ads", "Portadas"]} />
        </div>
      </div>
    </div>
  );
}

function TakeoverStage() {
  return (
    <div className="relative overflow-hidden border border-line bg-void p-3 text-bone shadow-[0_40px_120px_-50px_rgba(10,10,10,.7)]">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-acid" />
          <span className="h-2 w-2 rounded-full bg-electric" />
          <span className="h-2 w-2 rounded-full bg-neon" />
        </div>
        <span className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-muted">novix.store / home</span>
        <span className="font-mono text-[0.34rem] uppercase tracking-[0.12em] text-muted">12 · cromo</span>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative overflow-hidden bg-bone p-5 text-void">
          <div className="chrome-grid absolute inset-0 opacity-15" />
          <div className="chrome-orb absolute -right-7 -top-7 h-28 w-28 rounded-full opacity-55" />
          <MascotSignal className="absolute -right-2 -top-4 h-36 w-auto opacity-95" />
          <div className="relative">
            <p className="font-mono text-[0.36rem] uppercase tracking-[0.16em] text-acid">Motion / hero</p>
            <p className="mt-2 max-w-[11ch] font-display text-[clamp(1.8rem,3.4vw,3rem)] uppercase leading-[0.84]">
              La señal,
              <br />
              <span className="text-acid italic">sin ruido.</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {["Streaming", "Música", "Anime"].map((tag) => (
                <span key={tag} className="border border-void/20 px-2 py-1 font-mono text-[0.32rem] uppercase tracking-[0.1em] text-void/40">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-line bg-surface p-3">
          <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[0.32rem] uppercase tracking-[0.12em] text-muted">
            <span>affectUI / seguimiento</span>
            <span className="text-acid">live</span>
          </div>
          <p className="mt-2 font-display text-[1.3rem] uppercase leading-none">NX-8F2K</p>
          <div className="mt-2 flex items-center justify-between font-mono text-[0.3rem] uppercase tracking-[0.1em] text-muted">
            <span>Activación</span>
            <span>2 / 4</span>
          </div>
          <div className="mt-1.5 h-1.5 bg-line/30">
            <div className="h-full w-1/2 bg-acid" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {STEPS.map((step) => (
              <div key={step.id} className="flex items-center gap-1.5 border border-line/70 px-1.5 py-1.5 text-[0.5rem] text-muted">
                <span className={`flex h-2.5 w-2.5 items-center justify-center rounded-full border text-[0.26rem] ${step.done ? "border-electric bg-electric text-white" : "border-line"}`}>
                  {step.done ? "✓" : ""}
                </span>
                {step.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
        <div className="relative overflow-hidden border border-line bg-bone p-3 text-void">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(244,114,182,.22),transparent_30%)]" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="font-mono text-[0.32rem] uppercase tracking-[0.12em] text-acid">Remotion / marca</p>
              <p className="mt-1 font-display text-lg uppercase leading-none">NØVIX / 6 s</p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-void/25 text-[0.5rem] text-void/60">▶</span>
          </div>
        </div>
        <div className="border border-line bg-surface p-3">
          <p className="font-mono text-[0.32rem] uppercase tracking-[0.12em] text-muted">Resultado</p>
          <p className="mt-1 text-[0.56rem] leading-relaxed text-muted">Cine, consola y transmisión en una sola marca.</p>
        </div>
      </div>
    </div>
  );
}

const VISUALS = { "01": CineStage, "02": HudStage, "03": BroadcastStage, "04": TakeoverStage } as const;

function DirectionCopy({ direction, dark }: { direction: (typeof DIRECTIONS)[number]; dark: boolean }) {
  const muted = dark ? "text-void/40" : "text-muted";
  const strong = dark ? "text-void" : "text-bone";
  const border = dark ? "border-void/15" : "border-line";
  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex items-center gap-3">
        <span className={`font-mono text-[0.44rem] uppercase tracking-[0.16em] ${dark ? "text-acid" : "text-electric"}`}>
          {direction.id} / {direction.repo}
        </span>
        <span className={`h-px w-12 ${dark ? "bg-void/25" : "bg-line"}`} />
        <span className={`font-mono text-[0.4rem] uppercase tracking-[0.12em] ${muted}`}>{direction.tag}</span>
      </div>
      <h2 className={`mt-4 font-display text-[clamp(2.6rem,5.4vw,5.4rem)] uppercase leading-[0.82] ${strong}`}>
        {direction.title.split(" ").map((word, index) => (
          <span key={word} className={index === 1 ? "italic text-acid" : undefined}>
            {word}
            {index < direction.title.split(" ").length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
      <p className={`mt-4 max-w-md text-[0.84rem] leading-relaxed ${muted}`}>{direction.summary}</p>
      <ul className={`mt-6 space-y-2 border-t pt-4 ${border}`}>
        {direction.bullets.map((bullet) => (
          <li key={bullet} className={`flex gap-2 text-[0.72rem] leading-relaxed ${muted}`}>
            <span className="mt-[0.38rem] h-1 w-1 shrink-0 bg-acid" />
            {bullet}
          </li>
        ))}
      </ul>
      <p className={`mt-5 max-w-sm border-l pl-3 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.1em] ${border} ${muted}`}>
        {direction.note}
      </p>
    </div>
  );
}

export function OptionsV2Preview() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-[#070708] text-void">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070708]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-void" />
            <span className="hidden font-mono text-[0.44rem] uppercase tracking-[0.16em] text-void/35 sm:inline">direcciones / v2</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.42rem] uppercase tracking-[0.12em]">
            <Link href="/preview/labs" className="text-void/40 hover:text-void">Laboratorio</Link>
            <Link href="/" className="text-void/40 hover:text-void">Home →</Link>
          </div>
        </div>
      </header>

      <section ref={heroRef} className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden border-b border-white/10 px-5 pb-8 pt-14 lg:px-8 lg:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,.28),transparent_32%),radial-gradient(circle_at_80%_70%,rgba(6,182,212,.18),transparent_30%),radial-gradient(circle_at_55%_40%,rgba(244,114,182,.12),transparent_35%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(230,232,238,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(230,232,238,.12)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
        <motion.div style={{ y: heroY }} className="pointer-events-none absolute right-[7%] top-[18%] hidden lg:block">
          <div className="relative flex h-72 w-72 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-void/10" />
            <div className="absolute inset-8 rounded-full border border-void/10" />
            <div className="chrome-orb h-40 w-40 rounded-full opacity-95" />
            <div className="absolute h-56 w-56 rounded-full bg-electric/15 blur-3xl" />
            <span className="absolute bottom-1 right-0 font-mono text-[0.36rem] uppercase tracking-[0.14em] text-void/30">12 / cromo</span>
          </div>
        </motion.div>
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 items-center">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="w-full">
            <div className="flex items-center gap-3 font-mono text-[0.46rem] uppercase tracking-[0.18em] text-acid">
              <span className="h-px w-10 bg-acid" />
              NØVIX / motion lab
            </div>
            <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.4rem,9.2vw,9.5rem)] uppercase leading-[0.78] tracking-[-0.02em]">
              Cuatro
              <br />
              <span className="text-acid italic">direcciones.</span>
            </h1>
            <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-[0.9rem] leading-relaxed text-void/45">
                No cuatro tarjetas. Cuatro formas de que NØVIX se sienta como una marca, no como una tienda más.
              </p>
              <div className="flex items-center gap-3 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-void/35">
                <span>Desliza para entrar</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-void/20">↓</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto mt-12 w-full max-w-[1280px]">
          <div className="grid gap-2 border-t border-white/10 pt-3 sm:grid-cols-4">
            {DIRECTIONS.map((direction) => (
              <a key={direction.id} href={`#dir-${direction.id}`} className="group flex items-baseline gap-2 border-b border-white/10 py-3 sm:border-b-0 sm:border-r sm:px-4 sm:last:border-r-0">
                <span className="font-mono text-[0.4rem] text-acid">{direction.id}</span>
                <span className="font-display text-[1.1rem] uppercase leading-none text-void/70 transition group-hover:text-acid">{direction.title}</span>
              </a>
            ))}
          </div>
          <Marquee items={["Motion", "affectUI", "Remotion", "12 · Cromo", "NØVA", "Señal"]} className="mt-3 border-y border-white/10 py-2 text-void/30" />
        </div>
      </section>

      <nav className="sticky top-[57px] z-40 border-b border-white/10 bg-[#070708]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {DIRECTIONS.map((direction) => (
            <a key={direction.id} href={`#dir-${direction.id}`} className="shrink-0 border border-white/10 px-3 py-2 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-void/40 transition hover:border-acid hover:text-acid">
              {direction.id} · {direction.title}
            </a>
          ))}
        </div>
      </nav>

      <main>
        {DIRECTIONS.map((direction, index) => {
          const Visual = VISUALS[direction.id];
          const dark = index % 2 === 0;
          return (
            <section
              key={direction.id}
              id={`dir-${direction.id}`}
              className={`relative scroll-mt-24 overflow-hidden border-b px-5 py-16 lg:px-8 lg:py-24 ${dark ? "border-white/10 bg-bone text-void" : "border-line bg-void text-bone"}`}
            >
              <div className={`absolute inset-0 opacity-[0.06] ${dark ? "bg-[linear-gradient(rgba(230,232,238,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(230,232,238,.2)_1px,transparent_1px)]" : "hairline-grid"} [background-size:44px_44px]`} />
              <span className={`pointer-events-none absolute -right-4 top-8 select-none font-display text-[13rem] leading-none opacity-[0.035] sm:text-[18rem] ${dark ? "text-void" : "text-bone"}`}>
                {direction.id}
              </span>
              <div className="relative mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-14">
                <DirectionCopy direction={direction} dark={dark} />
                <div className="min-w-0">
                  <Visual />
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <section className="relative overflow-hidden bg-bone px-5 py-16 text-void lg:px-8 lg:py-24">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-6 border border-void/15 bg-[#111114] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-acid">Elige una dirección</p>
            <p className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-[0.9]">
              Dime <span className="text-acid">01, 02, 03 o 04.</span>
            </p>
            <p className="mt-3 max-w-xl text-[0.8rem] leading-relaxed text-void/40">
              Aplico la elegida al home, verifico lint, typecheck, build y HTTP 200, y hago el deploy final.
            </p>
          </div>
          <Link href="/preview/labs" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-void/25 px-4 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-void/60 transition hover:border-acid hover:text-acid">
            Ver laboratorio
            <Icon name="arrowRight" size={13} />
          </Link>
        </div>
      </section>
    </div>
  );
}
