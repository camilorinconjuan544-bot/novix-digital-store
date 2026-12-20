"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";

const IDEAS = [
  { id: "01", label: "Órbita", note: "Split oscuro con núcleo cromado, anillos y halo en movimiento." },
  { id: "02", label: "Kinética", note: "Tipografía en movimiento, marquesina y formulario editorial." },
  { id: "03", label: "Aurora", note: "Fondo vivo, vidrio, partículas y borde cónico giratorio." },
  { id: "04", label: "Terminal", note: "Consola viva con lectura de seguridad, scanline y cursor." },
  { id: "05", label: "Fusión", note: "Órbita + Kinética: mitad consola oscura, mitad editorial clara." },
] as const;

type IdeaId = (typeof IDEAS)[number]["id"];

const FEED = [
  "tls.handshake ........ ok",
  "cookie.httpOnly ...... ok",
  "audit.stream ......... on",
  "session.verify ....... ok",
];

const PARTICLES = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  size: index % 4 === 0 ? 3 : 2,
  delay: (index % 7) * 0.35,
  duration: 5 + (index % 5),
}));

function stop(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

function PreviewHeader({ idea, onChange }: { idea: IdeaId; onChange: (id: IdeaId) => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo variant="compact" className="text-bone" />
          <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted sm:inline">
            5 ideas · login admin
          </span>
        </div>
        <div className="no-scrollbar order-3 flex w-full gap-1 overflow-x-auto sm:order-2 sm:w-auto">
          {IDEAS.map((item) => (
            <motion.button
              key={item.id}
              layout
              type="button"
              onClick={() => onChange(item.id)}
              aria-pressed={idea === item.id}
              className={`relative shrink-0 border px-2.5 py-1.5 font-mono text-[0.46rem] uppercase tracking-[0.12em] transition-colors ${
                idea === item.id
                  ? "border-acid text-bone"
                  : "border-line text-bone/50 hover:border-bone/40 hover:text-bone"
              }`}
            >
              {idea === item.id && (
                <motion.span
                  layoutId="active-idea"
                  className="absolute inset-0 bg-acid"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">
                {item.id} · {item.label}
              </span>
            </motion.button>
          ))}
        </div>
        <Link
          href="/admin/login"
          className="order-2 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/35 transition hover:text-bone sm:order-3"
        >
          Login actual →
        </Link>
      </div>
    </header>
  );
}

function Aurora({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 top-[-20%] h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.55),transparent_62%)] blur-3xl"
        animate={reduce ? undefined : { x: [0, 90, 0], y: [0, -50, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-1/4 bottom-[-30%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,rgba(53,224,240,0.32),transparent_65%)] blur-3xl"
        animate={reduce ? undefined : { x: [0, -80, 0], y: [0, 40, 0], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/3 top-1/3 h-[50vh] w-[50vh] rounded-full bg-[radial-gradient(circle,rgba(255,46,139,0.28),transparent_65%)] blur-3xl"
        animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 60, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Particles({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-void/60"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={reduce ? undefined : { y: [0, -30, 0], opacity: [0.15, 0.8, 0.15] }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function TerminalFeed() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCount((value) => (value >= FEED.length ? 1 : value + 1));
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-void/35">
      {FEED.slice(0, count).map((line) => (
        <p key={line} className="flex items-center gap-2">
          <span className="h-1 w-1 bg-acid" />
          {line}
        </p>
      ))}
      <span className="inline-block h-2.5 w-1.5 animate-pulse bg-electric" />
    </div>
  );
}

function IdeaOrbita() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100vh-104px)] overflow-hidden bg-bone text-void sm:min-h-[calc(100vh-64px)]">
      <div className="chrome-grid absolute inset-0 opacity-20" />
      <div className="relative grid min-h-[inherit] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-void/10 p-10 lg:flex xl:p-12">
          <div className="flex items-start justify-between gap-4">
            <Logo variant="full" className="w-48 text-void" />
            <span className="flex items-center gap-2 border border-void/15 px-2.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-void/40">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              01 / Órbita
            </span>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center">
            <motion.div
              className="absolute inset-4 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,46,139,0.55),transparent_30%,rgba(53,224,240,0.45),transparent_60%)] blur-2xl"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <div className="chrome-orb absolute h-64 w-64 rounded-full opacity-50" />
            <div className="chrome-sheen absolute h-64 w-64 rounded-full opacity-35" />

            <motion.div
              className="absolute h-[19rem] w-[19rem] rounded-full border border-dashed border-void/20"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid shadow-[0_0_18px_#ff2e8b]" />
            </motion.div>
            <motion.div
              className="absolute h-[15rem] w-[15rem] rounded-full border border-void/10"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-electric" />
            </motion.div>

            <motion.span
              className="relative font-display text-[7.5rem] uppercase leading-none tracking-[-0.04em] text-void/90 drop-shadow-[0_0_30px_rgba(255,46,139,0.25)]"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              NØ
            </motion.span>
            <span className="absolute left-0 top-6 font-mono text-[0.42rem] uppercase tracking-[0.18em] text-void/25">
              Core / 01
            </span>
            <span className="absolute bottom-6 right-0 font-mono text-[0.42rem] uppercase tracking-[0.18em] text-acid/60">
              Sync 99.9%
            </span>
          </div>

          <div>
            <p className="font-display text-5xl uppercase leading-[0.86] text-void">
              Control total
              <br />
              <span className="text-acid">del catálogo.</span>
            </p>
            <p className="mt-4 max-w-xs font-mono text-[0.52rem] uppercase leading-relaxed tracking-[0.14em] text-void/35">
              Productos · pedidos · clientes · promociones · analíticas
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center px-5 py-14">
          <div className="w-full max-w-md">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-acid">Acceso privado</span>
              <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-void/30">Sistema / 01</span>
            </div>
            <h1 className="display mt-3 text-5xl text-void">Panel NØVIX</h1>
            <p className="mt-2 text-sm text-void/45">Ingresa con tu cuenta administrativa para gestionar la tienda.</p>

            <div className="relative mt-8">
              <motion.div
                className="pointer-events-none absolute -inset-px bg-[conic-gradient(from_0deg,transparent,rgba(255,46,139,0.65),transparent_30%,rgba(53,224,240,0.55),transparent_60%)] opacity-40 blur-[6px]"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />
              <form onSubmit={stop} className="relative border border-void/15 bg-[#111114] p-5 sm:p-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="idea1-email" className="mb-1.5 block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-void/40">
                      Correo
                    </label>
                    <div className="relative">
                      <Icon name="mail" size={15} className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-void/30" />
                      <input id="idea1-email" type="email" placeholder="admin@novix.store" className="h-11 w-full border border-void/15 bg-void/5 pl-10 pr-3 text-sm text-void outline-none transition placeholder:text-void/25 focus:border-acid/60 focus:ring-2 focus:ring-acid/10" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="idea1-password" className="mb-1.5 block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-void/40">
                      Contraseña
                    </label>
                    <div className="relative">
                      <Icon name="lock" size={15} className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-void/30" />
                      <input id="idea1-password" type="password" placeholder="••••••••••" className="h-11 w-full border border-void/15 bg-void/5 pl-10 pr-11 text-sm text-void outline-none transition placeholder:text-void/25 focus:border-acid/60 focus:ring-2 focus:ring-acid/10" />
                      <span className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-void/35">
                        <Icon name="eye" size={15} />
                      </span>
                    </div>
                  </div>
                </div>
                <button type="submit" className="group mt-5 flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-bone transition hover:bg-[#db2777]">
                  Entrar al panel
                  <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-void/25">
                  <Icon name="lock" size={10} />
                  Acceso restringido · cookie httpOnly
                </p>
              </form>
            </div>

            <Link href="/admin/login" className="mt-6 flex items-center justify-center gap-2 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-void/30 transition hover:text-void">
              <Icon name="arrowRight" size={12} className="rotate-180" />
              Volver a la tienda
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdeaKinetica() {
  const reduce = useReducedMotion();

  return (
    <section className="min-h-[calc(100vh-104px)] overflow-hidden bg-void text-bone sm:min-h-[calc(100vh-64px)]">
      <div className="grid min-h-[inherit] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex flex-col justify-between overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute inset-x-0 top-20 overflow-hidden opacity-[0.045]">
            <div className="marquee-track-slow flex w-max items-center gap-8 whitespace-nowrap font-display text-[10rem] uppercase leading-none text-bone">
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index} className="flex items-center gap-8">
                  NØVIX <span className="text-acid">/</span> CONTROL <span className="text-acid">/</span>
                </span>
              ))}
            </div>
          </div>
          <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[0.42rem] uppercase tracking-[0.24em] text-bone/20 [writing-mode:vertical-rl] lg:block">
            Acceso / 02 / NØVIX
          </span>

          <div className="flex items-start justify-between gap-4">
            <Logo variant="full" className="w-48 text-bone" />
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-bone/35">02 / Kinética</span>
          </div>

          <div className="relative py-10">
            <span className="pointer-events-none absolute -left-4 -top-10 font-display text-[12rem] leading-none text-bone/[0.04]">02</span>
            <p className="eyebrow relative text-electric">Administración</p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="display relative mt-3 text-[clamp(3rem,8.8vw,8rem)] leading-[0.82] text-bone"
            >
              Acceso
              <br />
              <span className="italic text-acid">privado.</span>
            </motion.h1>
            <p className="relative mt-6 max-w-md text-sm leading-relaxed text-bone/45">
              Un solo lugar para controlar el catálogo, los pedidos y la operación de NØVIX.
            </p>
            <div className="relative mt-8 flex items-center gap-4">
              <motion.span
                className="h-px w-16 origin-left bg-acid"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
              <span className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-bone/35">Solo personal autorizado</span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
            <div className="relative w-48 overflow-hidden">
              <div className="marquee-track flex w-max items-center gap-4 whitespace-nowrap font-mono text-[0.46rem] uppercase tracking-[0.16em] text-bone/35">
                {Array.from({ length: 4 }, (_, index) => (
                  <span key={index} className="flex items-center gap-4">
                    Control <span className="h-1 w-1 bg-acid" /> Operación <span className="h-1 w-1 bg-acid" />
                  </span>
                ))}
              </div>
            </div>
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-bone/25">NØVIX / 02</span>
          </div>
        </div>

        <div className="flex items-center border-t border-line bg-surface-2 px-6 py-12 lg:border-l lg:border-t-0 lg:px-10">
          <div className="mx-auto w-full max-w-sm">
            <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-bone/35">01 / Credenciales</p>
            <h2 className="mt-2 font-display text-3xl uppercase text-bone">Ingresa</h2>
            <form onSubmit={stop} className="mt-8 space-y-6">
              <label className="block">
                <span className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/45">
                  <span>Correo</span>
                  <span>01</span>
                </span>
                <input type="email" placeholder="admin@novix.store" className="mt-2 h-11 w-full border-0 border-b border-line bg-transparent px-0 text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-bone" />
              </label>
              <label className="block">
                <span className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/45">
                  <span>Contraseña</span>
                  <span>02</span>
                </span>
                <input type="password" placeholder="••••••••••" className="mt-2 h-11 w-full border-0 border-b border-line bg-transparent px-0 text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-bone" />
              </label>
              <button type="submit" className="group flex h-12 w-full items-center justify-between bg-bone px-4 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-void transition hover:bg-bone/90">
                Entrar al panel
                <Icon name="arrowRight" size={15} className="text-acid transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-bone/30">Sesión cifrada · cookie httpOnly</p>
            </form>
            <Link href="/admin/login" className="mt-8 flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35 transition hover:text-bone">
              <Icon name="arrowRight" size={12} className="rotate-180" />
              Volver a la tienda
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdeaAurora() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100vh-104px)] items-center justify-center overflow-hidden bg-[#07060c] px-5 py-14 text-void sm:min-h-[calc(100vh-64px)]">
      <Aurora reduce={reduce} />
      <div className="chrome-grid absolute inset-0 opacity-30" />
      <Particles reduce={reduce} />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[-20%] h-[120vh] w-[38vw] -translate-x-1/2 bg-[linear-gradient(to_bottom,rgba(238,240,244,0.1),transparent_70%)] blur-2xl"
        animate={reduce ? undefined : { x: [-40, 40, -40], rotate: [-8, 8, -8] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative w-full max-w-md">
        <div className="flex items-center justify-between gap-4">
          <Logo variant="full" className="w-40 text-void" />
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-void/35">03 / Aurora</span>
        </div>

        <motion.div
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative mt-8"
        >
          <motion.div
            className="absolute -inset-px bg-[conic-gradient(from_0deg,transparent,rgba(255,46,139,0.7),transparent_30%,rgba(53,224,240,0.6),transparent_60%)] opacity-50 blur-[4px]"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative border border-void/15 bg-void/[0.06] p-6 backdrop-blur-2xl sm:p-8">
            <motion.div
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-void/60 to-transparent"
              animate={reduce ? undefined : { opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="eyebrow text-acid">Acceso privado</span>
            <h1 className="display mt-2 text-4xl text-void">Panel NØVIX</h1>
            <p className="mt-2 text-sm leading-relaxed text-void/45">Ingresa con tu cuenta administrativa.</p>

            <form onSubmit={stop} className="mt-6 space-y-4">
              <div>
                <label htmlFor="idea3-email" className="mb-1.5 block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-void/40">Correo</label>
                <div className="relative">
                  <Icon name="mail" size={15} className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-void/30" />
                  <input id="idea3-email" type="email" placeholder="admin@novix.store" className="h-11 w-full border border-void/15 bg-void/[0.04] pl-10 pr-3 text-sm text-void outline-none transition placeholder:text-void/25 focus:border-acid/60 focus:ring-2 focus:ring-acid/10" />
                </div>
              </div>
              <div>
                <label htmlFor="idea3-password" className="mb-1.5 block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-void/40">Contraseña</label>
                <div className="relative">
                  <Icon name="lock" size={15} className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-void/30" />
                  <input id="idea3-password" type="password" placeholder="••••••••••" className="h-11 w-full border border-void/15 bg-void/[0.04] pl-10 pr-11 text-sm text-void outline-none transition placeholder:text-void/25 focus:border-acid/60 focus:ring-2 focus:ring-acid/10" />
                  <span className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-void/35">
                    <Icon name="eye" size={15} />
                  </span>
                </div>
              </div>
              <button type="submit" className="group flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-bone transition hover:bg-[#db2777]">
                Entrar al panel
                <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="flex items-center justify-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-void/25">
                <Icon name="lock" size={10} />
                Sesión cifrada en cookie httpOnly
              </p>
            </form>
          </div>
        </motion.div>

        <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-void/30">
          <span>NØVIX / sistema seguro</span>
          <Link href="/admin/login" className="transition hover:text-void">Login actual →</Link>
        </div>
      </div>
    </section>
  );
}

function IdeaTerminal() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100vh-104px)] overflow-hidden bg-[#050507] text-void sm:min-h-[calc(100vh-64px)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(53,224,240,0.045)_1px,transparent_1px)] bg-[length:100%_4px] opacity-60" />
      <div className="relative grid min-h-[inherit] lg:grid-cols-[0.85fr_1.15fr]">
        <div className="hidden flex-col justify-between border-r border-void/10 p-10 lg:flex xl:p-12">
          <div className="flex items-center justify-between gap-4">
            <Logo variant="compact" className="text-void" />
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-electric">Secure / 04</span>
          </div>

          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-electric">{"// Consola de acceso"}</p>
            <h1 className="mt-4 font-display text-[clamp(3rem,6vw,5rem)] uppercase leading-[0.84] text-void">
              Solo
              <br />
              <span className="text-acid">personal.</span>
            </h1>
            <div className="mt-6 border border-void/10 bg-void/[0.02] p-3">
              <TerminalFeed />
            </div>
            <ul className="mt-6 space-y-2.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-void/40">
              {["Cifrado en tránsito", "Cookie httpOnly", "Auditoría de accesos", "Sesión de administrador"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" size={12} className="text-acid" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-electric/15" />
              <motion.div
                className="absolute inset-3 rounded-full border border-electric/30"
                animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="font-mono text-[0.42rem] uppercase tracking-[0.18em] text-electric/60">Secure</span>
            </div>
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-void/20">NØVIX / terminal</span>
          </div>
        </div>

        <div className="flex items-center justify-center px-5 py-14">
          <div className="relative w-full max-w-md overflow-hidden border border-void/15 bg-[#0b0b0f] p-5 font-mono shadow-[0_0_80px_-40px_#35e0f0] sm:p-6">
            <motion.div
              className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-electric/10 to-transparent"
              animate={reduce ? undefined : { y: ["-100%", "700%"] }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative z-10 flex items-center justify-between border-b border-void/10 pb-3">
              <span className="flex items-center gap-2 text-[0.5rem] uppercase tracking-[0.14em] text-void/45">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                root@novix
              </span>
              <span className="text-[0.44rem] uppercase tracking-[0.14em] text-void/25">TTY / 04</span>
            </div>

            <p className="relative z-10 mt-4 text-[0.6rem] text-electric">
              $ login --admin <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-electric align-middle" />
            </p>

            <form onSubmit={stop} className="relative z-10 mt-4 space-y-4">
              <label className="block">
                <span className="flex items-center justify-between text-[0.5rem] uppercase tracking-[0.14em] text-void/40">
                  <span>[01] correo</span>
                  <span>EMAIL</span>
                </span>
                <input type="email" placeholder="admin@novix.store" className="mt-1.5 h-10 w-full border border-void/15 bg-void/5 px-3 text-xs text-void outline-none transition placeholder:text-void/20 focus:border-acid" />
              </label>
              <label className="block">
                <span className="flex items-center justify-between text-[0.5rem] uppercase tracking-[0.14em] text-void/40">
                  <span>[02] contraseña</span>
                  <span>PASS</span>
                </span>
                <input type="password" placeholder="••••••••••" className="mt-1.5 h-10 w-full border border-void/15 bg-void/5 px-3 text-xs text-void outline-none transition placeholder:text-void/20 focus:border-acid" />
              </label>
              <button type="submit" className="group flex h-11 w-full items-center justify-between bg-acid px-4 text-[0.58rem] uppercase tracking-[0.16em] text-bone transition hover:bg-[#db2777]">
                Acceder
                <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>

            <p className="relative z-10 mt-4 border-t border-void/10 pt-3 text-[0.46rem] uppercase tracking-[0.12em] text-void/25">
              TLS 1.3 · cookie httpOnly · auditoría activa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdeaFusion() {
  const reduce = useReducedMotion();

  return (
    <section className="min-h-[calc(100vh-104px)] overflow-hidden bg-bone text-void sm:min-h-[calc(100vh-64px)]">
      <div className="grid min-h-[inherit] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative flex flex-col justify-between overflow-hidden p-8 sm:p-12">
          <div className="chrome-grid absolute inset-0 opacity-20" />
          <div className="pointer-events-none absolute inset-x-0 top-[58%] overflow-hidden opacity-[0.035]">
            <div className="marquee-track-slow flex w-max items-center gap-8 whitespace-nowrap font-display text-[9rem] uppercase leading-none text-void">
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index} className="flex items-center gap-8">
                  NØVIX <span className="text-acid">/</span> CONTROL <span className="text-acid">/</span>
                </span>
              ))}
            </div>
          </div>
          <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[0.42rem] uppercase tracking-[0.24em] text-void/20 [writing-mode:vertical-rl] lg:block">
            Acceso / 05 / NØVIX
          </span>

          <div className="relative flex items-start justify-between gap-4">
            <Logo variant="full" className="w-48 text-void" />
            <span className="flex items-center gap-2 border border-void/15 px-2.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-void/40">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              05 / Fusión
            </span>
          </div>

          <div className="relative grid items-center gap-8 py-8 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow text-acid">Administración / 05</p>
              <h1 className="display mt-3 text-[clamp(3rem,6.4vw,6rem)] leading-[0.84] text-void">
                Control
                <br />
                <span className="italic text-acid">total.</span>
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-void/45">
                Lo mejor de dos mundos: la energía de la órbita y la claridad editorial, en un solo acceso.
              </p>
              <div className="mt-7 flex items-center gap-4">
                <motion.span
                  className="h-px w-16 origin-left bg-acid"
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
                <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-void/35">Consola + editorial</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Productos", "Pedidos", "Clientes", "Analytics"].map((item) => (
                  <span key={item} className="border border-void/15 px-2 py-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-void/35">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-56 items-center justify-center sm:w-64">
              <motion.div
                className="absolute inset-3 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,46,139,0.55),transparent_30%,rgba(53,224,240,0.45),transparent_60%)] blur-2xl"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              />
              <div className="chrome-orb absolute h-40 w-40 rounded-full opacity-50" />
              <div className="chrome-sheen absolute h-40 w-40 rounded-full opacity-35" />
              <motion.div
                className="absolute h-52 w-52 rounded-full border border-dashed border-void/20"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid shadow-[0_0_18px_#ff2e8b]" />
              </motion.div>
              <motion.div
                className="absolute h-44 w-44 rounded-full border border-void/10"
                animate={reduce ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-electric" />
              </motion.div>
              <motion.span
                className="relative font-display text-[4.5rem] uppercase leading-none tracking-[-0.04em] text-void/90 drop-shadow-[0_0_26px_rgba(255,46,139,0.25)]"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                NØ
              </motion.span>
            </div>
          </div>

          <div className="relative flex items-end justify-between gap-4 border-t border-void/10 pt-4">
            <div className="relative w-48 overflow-hidden">
              <div className="marquee-track flex w-max items-center gap-4 whitespace-nowrap font-mono text-[0.46rem] uppercase tracking-[0.16em] text-void/35">
                {Array.from({ length: 4 }, (_, index) => (
                  <span key={index} className="flex items-center gap-4">
                    Control <span className="h-1 w-1 bg-acid" /> Operación <span className="h-1 w-1 bg-acid" />
                  </span>
                ))}
              </div>
            </div>
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-void/25">NØVIX / 05</span>
          </div>
        </div>

        <div className="flex items-center border-t border-void/10 bg-void px-6 py-12 text-bone lg:border-l lg:border-t-0 lg:px-10">
          <div className="mx-auto w-full max-w-sm">
            <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-bone/35">01 / Credenciales</p>
            <h2 className="mt-2 font-display text-3xl uppercase text-bone">Ingresa</h2>
            <form onSubmit={stop} className="mt-8 space-y-6">
              <label className="block">
                <span className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/45">
                  <span>Correo</span>
                  <span>01</span>
                </span>
                <input type="email" placeholder="admin@novix.store" className="mt-2 h-11 w-full border-0 border-b border-line bg-transparent px-0 text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-bone" />
              </label>
              <label className="block">
                <span className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/45">
                  <span>Contraseña</span>
                  <span>02</span>
                </span>
                <input type="password" placeholder="••••••••••" className="mt-2 h-11 w-full border-0 border-b border-line bg-transparent px-0 text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-bone" />
              </label>
              <button type="submit" className="group flex h-12 w-full items-center justify-between bg-bone px-4 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-void transition hover:bg-bone/90">
                Entrar al panel
                <Icon name="arrowRight" size={15} className="text-acid transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-bone/30">Sesión cifrada · cookie httpOnly</p>
            </form>
            <Link href="/admin/login" className="mt-8 flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35 transition hover:text-bone">
              <Icon name="arrowRight" size={12} className="rotate-180" />
              Volver a la tienda
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdminLoginCuatroPreview() {
  const [idea, setIdea] = useState<IdeaId>("05");
  const reduce = useReducedMotion();
  const active = IDEAS.find((item) => item.id === idea);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const spotX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.4 });
  const spotY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.4 });
  const spotlight = idea !== "02";

  return (
    <div
      className="min-h-screen bg-void text-bone"
      onPointerMove={(event) => {
        mouseX.set(event.clientX);
        mouseY.set(event.clientY);
      }}
    >
      <PreviewHeader idea={idea} onChange={setIdea} />
      <div className="border-b border-line bg-surface px-4 py-2 sm:px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={idea}
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-[1440px] font-mono text-[0.48rem] uppercase tracking-[0.12em] text-muted"
          >
            {active?.note}
          </motion.p>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={idea}
          initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {idea === "01" && <IdeaOrbita />}
          {idea === "02" && <IdeaKinetica />}
          {idea === "03" && <IdeaAurora />}
          {idea === "04" && <IdeaTerminal />}
          {idea === "05" && <IdeaFusion />}
        </motion.div>
      </AnimatePresence>

      {spotlight && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed z-40 hidden h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,46,139,0.1),transparent_65%)] blur-2xl lg:block"
          style={{ left: spotX, top: spotY }}
        />
      )}
    </div>
  );
}
