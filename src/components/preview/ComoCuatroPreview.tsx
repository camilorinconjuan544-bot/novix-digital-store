"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { Icon, type IconName } from "@/components/ui/Icon";

const STEPS: { n: string; title: string; short: string; text: string; icon: IconName }[] = [
  {
    n: "01",
    title: "Elige tu plan",
    short: "Elige",
    text: "Mira la ficha, la duración y las condiciones antes de pagar.",
    icon: "search",
  },
  {
    n: "02",
    title: "Paga por Nequi o Bancolombia",
    short: "Paga",
    text: "Una persona valida el pago y te confirma el monto.",
    icon: "bank",
  },
  {
    n: "03",
    title: "Recibe los pasos por WhatsApp",
    short: "Recibe",
    text: "Te acompañamos hasta que el servicio quede activo.",
    icon: "whatsapp",
  },
];

const IDEAS = [
  { id: "01", label: "Riel editorial", note: "Números gigantes, líneas finas y cero tarjetas." },
  { id: "02", label: "Cinta negra", note: "Contraste total: fondo oscuro y pasos con glow rosa." },
  { id: "03", label: "Acordeón", note: "Split editorial con pasos que se abren al pasar el cursor." },
  { id: "04", label: "Stepper", note: "Selector de pasos con panel de detalle y progreso animado." },
] as const;

type IdeaId = (typeof IDEAS)[number]["id"];

function PreviewHeader({ idea, onChange }: { idea: IdeaId; onChange: (id: IdeaId) => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo variant="compact" className="text-bone" />
          <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted sm:inline">
            4 ideas · cómo funciona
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
                  layoutId="active-como-idea"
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
          href="/"
          className="order-2 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/35 transition hover:text-bone sm:order-3"
        >
          Volver al home →
        </Link>
      </div>
    </header>
  );
}

function IdeaRiel() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-void px-5 py-20 text-bone lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-5">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">03 / Cómo funciona</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.8rem)] uppercase leading-[0.88]">
              Tres pasos.
              <br />
              <span className="italic text-acid">Cero ruido.</span>
            </h2>
          </div>
          <div className="max-w-[240px] text-right">
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-muted">Activación humana</span>
            <p className="mt-2 text-[0.74rem] leading-relaxed text-muted">
              Sin contraseñas. Sin letra pequeña. Una persona real al otro lado.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-0">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.n}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative border-t border-bone/15 pt-5 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              {index < 2 && <span className="absolute right-0 top-0 hidden h-full w-px bg-bone/10 md:block" />}
              <div className="flex items-start justify-between">
                <span className="font-display text-[4.5rem] leading-[0.72] text-bone/15">{step.n}</span>
                <span className="flex h-9 w-9 items-center justify-center border border-line text-electric">
                  <Icon name={step.icon} size={16} />
                </span>
              </div>
              <h3 className="mt-5 max-w-[14rem] font-display text-[1.55rem] uppercase leading-none">{step.title}</h3>
              <p className="mt-3 max-w-xs text-[0.78rem] leading-relaxed text-muted">{step.text}</p>
              <span className="mt-6 flex items-center gap-2 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-bone/35">
                <span className="h-1 w-1 bg-acid" />
                Paso {step.n} / 03
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
          <span>Sin contraseñas</span>
          <span className="h-1 w-1 bg-acid" />
          <span>Sin letra pequeña</span>
          <span className="h-1 w-1 bg-acid" />
          <span>Soporte humano</span>
        </div>
      </div>
    </section>
  );
}

function IdeaCinta() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-bone px-5 py-20 text-void lg:px-8 lg:py-28">
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-void/15 pb-5">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">03 / Cómo funciona</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.8rem)] uppercase leading-[0.88] text-void">
              Tres pasos.
              <br />
              <span className="italic text-acid">Cero ruido.</span>
            </h2>
          </div>
          <div className="max-w-[240px] text-right">
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-void/40">Activación humana</span>
            <p className="mt-2 text-[0.74rem] leading-relaxed text-void/45">
              Sin contraseñas. Sin letra pequeña. Una persona real al otro lado.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.n}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduce ? undefined : { y: -4 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border border-void/15 bg-[#111114] p-6 transition-colors hover:border-acid/50 hover:shadow-[0_0_50px_-24px_#ff2e8b]"
            >
              {index < 2 && <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-acid/40 md:block" />}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-void/35">{step.n}</span>
                <Icon name={step.icon} size={18} className="text-acid" />
              </div>
              <div className="mt-8 max-w-[17rem] font-display text-[1.7rem] uppercase leading-none text-void">
                {step.title}
              </div>
              <p className="mt-3 text-[0.76rem] leading-relaxed text-void/45">{step.text}</p>
              <span className="mt-6 block h-px w-full bg-void/10 transition-colors group-hover:bg-acid/40" />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-void/30">
          <span>Elige · paga · recibe</span>
          <span>01 — 03</span>
        </div>
      </div>
    </section>
  );
}

function IdeaAcordeon() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section className="bg-void text-bone">
      <div className="mx-auto grid max-w-[1280px] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-line px-5 py-16 lg:border-b-0 lg:border-r lg:px-8 lg:py-24">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">03 / Cómo funciona</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,4.6vw,4.5rem)] uppercase leading-[0.88]">
            Tres pasos.
            <br />
            <span className="italic text-acid">Cero ruido.</span>
          </h2>
          <p className="mt-6 max-w-sm text-[0.82rem] leading-relaxed text-muted">
            Un proceso simple, con una persona real acompañando cada etapa. Toca un paso para ver qué pasa.
          </p>
          <div className="mt-10 flex items-end gap-4">
            <span className="font-display text-[8rem] leading-[0.72] text-bone/10">03</span>
            <div className="pb-2">
              <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-bone/35">Pasos</p>
              <p className="mt-1 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-muted">Activación humana</p>
            </div>
          </div>
        </div>

        <div className="px-5 py-10 lg:px-10 lg:py-24">
          {STEPS.map((step, index) => {
            const open = active === index;
            return (
              <div key={step.n} className="border-t border-line last:border-b">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  aria-expanded={open}
                  className="group flex w-full items-center gap-4 py-6 text-left"
                >
                  <span className={`font-mono text-[0.5rem] uppercase tracking-[0.16em] ${open ? "text-acid" : "text-bone/30"}`}>
                    {step.n}
                  </span>
                  <span className={`font-display text-[1.35rem] uppercase leading-none transition-colors ${open ? "text-bone" : "text-bone/55 group-hover:text-bone"}`}>
                    {step.title}
                  </span>
                  <span className={`ml-auto flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${open ? "border-acid text-acid" : "border-line text-bone/35 group-hover:text-bone"}`}>
                    <Icon name={step.icon} size={15} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key={step.n}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-lg pb-6 pl-8 text-[0.8rem] leading-relaxed text-muted">{step.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function IdeaStepper() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section className="bg-surface px-5 py-20 text-bone lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">03 / Cómo funciona</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.8rem)] uppercase leading-[0.88]">
            Tres pasos. <span className="italic text-acid">Cero ruido.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.82rem] leading-relaxed text-muted">
            Elige un paso y mira exactamente qué pasa. Sin contraseñas, sin letra pequeña.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-2">
          {STEPS.map((item, index) => (
            <button
              key={item.n}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`relative border px-3 py-4 text-left transition-colors ${
                active === index
                  ? "border-acid bg-bone text-void"
                  : "border-line bg-void text-bone/50 hover:border-bone/30 hover:text-bone"
              }`}
            >
              <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em]">{item.n}</span>
              <span className="mt-2 block font-display text-[0.95rem] uppercase leading-none">{item.short}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 h-px w-full bg-line">
          <motion.div
            className="h-px bg-acid"
            animate={{ width: `${((active + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="relative mt-8 border border-line bg-void p-6 sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center"
            >
              <div className="flex h-20 w-20 items-center justify-center border border-line text-acid">
                <Icon name={step.icon} size={30} />
              </div>
              <div>
                <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-electric">
                  Paso {step.n} / 03
                </p>
                <h3 className="mt-2 max-w-xl font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-none">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-[0.82rem] leading-relaxed text-muted">{step.text}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-bone/30">
                    {active === 2 ? "Listo para empezar" : "Siguiente paso"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActive((value) => (value + 1) % STEPS.length)}
                    className="group flex items-center gap-2 border border-line px-3 py-2 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-bone transition hover:border-acid hover:text-acid"
                  >
                    {active === 2 ? "Reiniciar" : "Siguiente"}
                    <Icon name="arrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
          <span>Elige · paga · recibe</span>
          <span>{active + 1} / 3</span>
        </div>
      </div>
    </section>
  );
}

export function ComoCuatroPreview() {
  const [idea, setIdea] = useState<IdeaId>("01");
  const reduce = useReducedMotion();
  const active = IDEAS.find((item) => item.id === idea);

  return (
    <div className="min-h-screen bg-void text-bone">
      <PreviewHeader idea={idea} onChange={setIdea} />
      <div className="border-b border-line bg-surface px-4 py-2 sm:px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={idea}
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            className="mx-auto max-w-[1440px] font-mono text-[0.48rem] uppercase tracking-[0.12em] text-muted"
          >
            {active?.note}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="border-b border-line bg-surface px-4 py-2 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">
          <span>Home / Cómo funciona</span>
          <span>Sección 03</span>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={idea}
          initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {idea === "01" && <IdeaRiel />}
          {idea === "02" && <IdeaCinta />}
          {idea === "03" && <IdeaAcordeon />}
          {idea === "04" && <IdeaStepper />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
