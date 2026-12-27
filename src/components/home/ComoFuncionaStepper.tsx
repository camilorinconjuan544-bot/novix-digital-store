"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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

export function ComoFuncionaStepper() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section id="como" className="scroll-mt-28 bg-[#101014] px-5 py-16 text-[#e8e6ea] lg:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#a78bfa]">03 / Cómo funciona</p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] uppercase leading-[0.9]">
            Tres pasos. <span className="italic text-[#a78bfa]">Cero ruido.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.82rem] leading-relaxed text-[#e8e6ea]/45">
            Elige un paso y mira exactamente qué pasa. Sin contraseñas, sin letra pequeña.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2">
          {STEPS.map((item, index) => (
            <button
              key={item.n}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`relative border px-3 py-4 text-left transition-colors ${
                active === index
                  ? "border-[#a78bfa]/50 bg-[#4c1d95] text-[#e8e6ea]"
                  : "border-[#e8e6ea]/10 bg-[#101014] text-[#e8e6ea]/45 hover:border-[#e8e6ea]/30 hover:text-[#e8e6ea]"
              }`}
            >
              <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em]">{item.n}</span>
              <span className="mt-2 block font-display text-[0.95rem] uppercase leading-none">{item.short}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 h-px w-full bg-white/10">
          <motion.div
            className="h-px bg-[linear-gradient(90deg,#4c1d95,#a78bfa,#4c1d95)]"
            animate={{ width: `${((active + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="mt-6 min-h-[260px] border border-[#e8e6ea]/10 bg-[#101014] p-6 sm:min-h-[220px] sm:p-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-7 sm:grid-cols-[auto_1fr] sm:items-center"
            >
              <div className="flex h-20 w-20 items-center justify-center border border-[#e8e6ea]/10 bg-[#101014] text-[#a78bfa]">
                <Icon name={step.icon} size={30} />
              </div>
              <div>
                <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-[#a78bfa]">
                  Paso {step.n} / 03
                </p>
                <h3 className="mt-2 max-w-xl font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-none">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-[0.82rem] leading-relaxed text-[#e8e6ea]/45">{step.text}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#e8e6ea]/45">
                    {active === 2 ? "Listo para empezar" : "Siguiente paso"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActive((value) => (value + 1) % STEPS.length)}
                    className="group flex items-center gap-2 border border-[#e8e6ea]/10 px-3 py-2 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-[#e8e6ea] transition hover:border-[#a78bfa] hover:text-[#a78bfa]"
                  >
                    {active === 2 ? "Reiniciar" : "Siguiente"}
                    <Icon name="arrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#e8e6ea]/45">
          <span>Elige · paga · recibe</span>
          <span>{active + 1} / 3</span>
        </div>
      </div>
    </section>
  );
}
