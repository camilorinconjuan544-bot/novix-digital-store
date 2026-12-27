"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TextReveal } from "@/components/affectui/text-reveal";
import { Icon } from "@/components/ui/Icon";

const FAQS = [
  {
    category: "Compra",
    q: "¿Piden mi contraseña?",
    a: "No. La activación se hace contigo y nunca pedimos acceso a tu cuenta. Si alguien te la pide a nombre de NØVIX, no es nuestro equipo.",
  },
  {
    category: "Tiempos",
    q: "¿Cuánto tarda la activación?",
    a: "Depende del plan y de la plataforma. Te confirmamos el tiempo antes de pagar y te avisamos por WhatsApp cuando esté listo.",
  },
  {
    category: "Pagos",
    q: "¿Puedo pagar por Nequi?",
    a: "Sí. También por transferencia Bancolombia, Daviplata o coordinando el medio por WhatsApp.",
  },
  {
    category: "Soporte",
    q: "¿Qué pasa si el servicio no queda activo?",
    a: "Revisamos el caso. Si no podemos activarlo, devolvemos el monto por el mismo medio de pago.",
  },
];

export function MesaRespuestas() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const item = FAQS[active];

  return (
    <section id="faq" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">FAQ / Mesa de respuestas</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] uppercase leading-none">
              Preguntas frecuentes.
            </h2>
          </div>
          <Link
            href="/faq"
            className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-acid hover:text-acid"
          >
            Ver todas →
          </Link>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="border border-line bg-void p-2">
            {FAQS.map((entry, index) => {
              const selected = active === index;
              return (
                <button
                  key={entry.q}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`relative flex w-full items-center gap-3 px-3 py-3 text-left transition-colors ${
                    selected ? "bg-surface text-bone" : "text-bone/45 hover:text-bone"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="home-faq-active"
                      className="absolute bottom-2 left-0 top-2 w-0.5 bg-electric"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-electric">
                    0{index + 1}
                  </span>
                  <span className="relative z-10 flex-1 font-display text-[clamp(0.95rem,1.5vw,1.1rem)] uppercase leading-none">
                    {entry.q}
                  </span>
                  <Icon name="arrowRight" size={12} className="relative z-10 opacity-40" />
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[300px] border border-line bg-bone p-6 text-void sm:p-8">
            <div className="flex items-center justify-between border-b border-void/15 pb-3 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-void/35">
              <span>Respuesta / 0{active + 1}</span>
              <span className="text-[#4c1d95]">{item.category}</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.q}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="mt-6 max-w-xl font-display text-[clamp(1.8rem,3.3vw,3rem)] uppercase leading-[0.92] text-void">
                  {item.q}
                </h3>
                <TextReveal
                  text={item.a}
                  by="word"
                  stagger={18}
                  duration={450}
                  className="mt-5 max-w-xl text-[0.84rem] leading-relaxed text-void/50"
                />
                <div className="mt-8 flex items-center justify-between border-t border-void/15 pt-4">
                  <span className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-void/30">
                    {active + 1} / {FAQS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActive((value) => (value + 1) % FAQS.length)}
                    className="inline-flex items-center gap-2 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-void/50 transition hover:text-acid"
                  >
                    Siguiente
                    <Icon name="arrowRight" size={12} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
