"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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

type Palette = {
  id: string;
  name: string;
  tag: string;
  note: string;
  section: string;
  eyebrow: string;
  heading: string;
  accent: string;
  muted: string;
  activeTab: string;
  inactiveTab: string;
  track: string;
  fill: string;
  panel: string;
  iconBox: string;
  button: string;
  swatches: [string, string][];
};

const PALETTES: Palette[] = [
  {
    id: "01",
    name: "Marfil / bronce",
    tag: "Igual al header",
    note: "La sección hereda el marfil cálido y el bronce de la isla. Continua con la decisión del header.",
    section: "bg-[#f1eadf] text-[#2a1c12]",
    eyebrow: "text-[#9a6b2f]",
    heading: "text-[#2a1c12]",
    accent: "text-[#b08d57]",
    muted: "text-[#2a1c12]/55",
    activeTab: "border-[#b08d57] bg-[#2a1c12] text-[#fbf7ef]",
    inactiveTab: "border-[#b08d57]/20 bg-[#fbf7ef] text-[#2a1c12]/55 hover:border-[#2a1c12]/30 hover:text-[#2a1c12]",
    track: "bg-[#b08d57]/20",
    fill: "bg-[#b08d57]",
    panel: "border-[#b08d57]/20 bg-[#fbf7ef]",
    iconBox: "border-[#b08d57]/25 text-[#b08d57]",
    button: "border-[#2a1c12]/20 text-[#2a1c12] hover:border-[#b08d57] hover:text-[#b08d57]",
    swatches: [
      ["Marfil", "#FBF7EF"],
      ["Cacao", "#2A1C12"],
      ["Bronce", "#B08D57"],
      ["Papel", "#F1EADF"],
    ],
  },
  {
    id: "02",
    name: "Nocturna / ácido",
    tag: "Consola",
    note: "Fondo grafito, paso activo en verde ácido y panel casi negro. La versión más técnica.",
    section: "bg-[#07070a] text-[#f2f4f8]",
    eyebrow: "text-[#a3e635]",
    heading: "text-[#f2f4f8]",
    accent: "text-[#a3e635]",
    muted: "text-white/45",
    activeTab: "border-[#a3e635] bg-[#a3e635] text-[#07070a]",
    inactiveTab: "border-white/10 bg-[#08080c] text-white/50 hover:border-white/30 hover:text-white",
    track: "bg-white/10",
    fill: "bg-[#a3e635]",
    panel: "border-white/10 bg-[#08080c]",
    iconBox: "border-white/10 text-[#a3e635]",
    button: "border-white/15 text-[#f2f4f8] hover:border-[#a3e635] hover:text-[#a3e635]",
    swatches: [
      ["Grafito", "#08080C"],
      ["Ácido", "#A3E635"],
      ["Humo", "#F2F4F8"],
      ["Noche", "#07070A"],
    ],
  },
  {
    id: "03",
    name: "Azul / cian",
    tag: "Técnica",
    note: "Azul profundo y cian. Más tranquila, con una lectura de servicio y soporte.",
    section: "bg-[#071426] text-[#e0f2fe]",
    eyebrow: "text-[#38bdf8]",
    heading: "text-[#e0f2fe]",
    accent: "text-[#38bdf8]",
    muted: "text-[#dbeafe]/45",
    activeTab: "border-[#38bdf8] bg-[#38bdf8] text-[#07111f]",
    inactiveTab: "border-[#38bdf8]/15 bg-[#0b1b33] text-[#dbeafe]/50 hover:border-[#38bdf8]/40 hover:text-[#e0f2fe]",
    track: "bg-[#38bdf8]/15",
    fill: "bg-[#38bdf8]",
    panel: "border-[#38bdf8]/20 bg-[#0b1b33]",
    iconBox: "border-[#38bdf8]/25 text-[#38bdf8]",
    button: "border-[#38bdf8]/20 text-[#e0f2fe] hover:border-[#38bdf8] hover:text-[#38bdf8]",
    swatches: [
      ["Abismo", "#071426"],
      ["Navy", "#0B1B33"],
      ["Cian", "#38BDF8"],
      ["Hielo", "#E0F2FE"],
    ],
  },
  {
    id: "04",
    name: "Porcelana / magenta",
    tag: "Marca",
    note: "Blanco porcelana y magenta. La opción más luminosa y la que más se acerca a la marca.",
    section: "bg-[#f7f3f0] text-[#1a1114]",
    eyebrow: "text-[#db2777]",
    heading: "text-[#1a1114]",
    accent: "text-[#db2777]",
    muted: "text-[#1a1114]/55",
    activeTab: "border-[#db2777] bg-[#db2777] text-[#fdf7f4]",
    inactiveTab: "border-[#db2777]/15 bg-[#fdf7f4] text-[#1a1114]/55 hover:border-[#db2777]/40 hover:text-[#1a1114]",
    track: "bg-[#db2777]/15",
    fill: "bg-[#db2777]",
    panel: "border-[#db2777]/20 bg-[#fdf7f4]",
    iconBox: "border-[#db2777]/25 text-[#db2777]",
    button: "border-[#1a1114]/20 text-[#1a1114] hover:border-[#db2777] hover:text-[#db2777]",
    swatches: [
      ["Porcelana", "#FDF7F4"],
      ["Tinta", "#1A1114"],
      ["Magenta", "#DB2777"],
      ["Lino", "#F7F3F0"],
    ],
  },
];

function ColorStepper({ palette }: { palette: Palette }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section className={`px-5 py-14 lg:px-8 lg:py-20 ${palette.section}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className={`font-mono text-[0.46rem] uppercase tracking-[0.16em] ${palette.eyebrow}`}>03 / Cómo funciona</p>
          <h2 className={`mt-3 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] uppercase leading-[0.9] ${palette.heading}`}>
            Tres pasos. <span className={`italic ${palette.accent}`}>Cero ruido.</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-md text-[0.82rem] leading-relaxed ${palette.muted}`}>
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
              className={`border px-3 py-4 text-left transition-colors ${
                active === index ? palette.activeTab : palette.inactiveTab
              }`}
            >
              <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em]">{item.n}</span>
              <span className="mt-2 block font-display text-[0.95rem] uppercase leading-none">{item.short}</span>
            </button>
          ))}
        </div>

        <div className={`mt-3 h-px w-full ${palette.track}`}>
          <motion.div
            className={`h-px ${palette.fill}`}
            animate={{ width: `${((active + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className={`mt-6 min-h-[260px] border p-6 sm:min-h-[220px] sm:p-9 ${palette.panel}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-7 sm:grid-cols-[auto_1fr] sm:items-center"
            >
              <div className={`flex h-20 w-20 items-center justify-center border ${palette.iconBox}`}>
                <Icon name={step.icon} size={30} />
              </div>
              <div>
                <p className={`font-mono text-[0.44rem] uppercase tracking-[0.16em] ${palette.eyebrow}`}>
                  Paso {step.n} / 03
                </p>
                <h3 className={`mt-2 max-w-xl font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-none ${palette.heading}`}>
                  {step.title}
                </h3>
                <p className={`mt-3 max-w-xl text-[0.82rem] leading-relaxed ${palette.muted}`}>{step.text}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className={`font-mono text-[0.44rem] uppercase tracking-[0.14em] ${palette.muted}`}>
                    {active === 2 ? "Listo para empezar" : "Siguiente paso"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActive((value) => (value + 1) % STEPS.length)}
                    className={`group flex items-center gap-2 border px-3 py-2 font-mono text-[0.48rem] uppercase tracking-[0.14em] transition ${palette.button}`}
                  >
                    {active === 2 ? "Reiniciar" : "Siguiente"}
                    <Icon name="arrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={`mt-4 flex items-center justify-between font-mono text-[0.44rem] uppercase tracking-[0.14em] ${palette.muted}`}>
          <span>Elige · paga · recibe</span>
          <span>{active + 1} / 3</span>
        </div>
      </div>
    </section>
  );
}

function PaletteCard({ palette }: { palette: Palette }) {
  return (
    <section id={`como-${palette.id}`} className="scroll-mt-24">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">{palette.id} / {palette.tag}</p>
          <h2 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-none text-void">{palette.name}</h2>
        </div>
        <p className="max-w-sm text-[0.72rem] leading-relaxed text-void/45">{palette.note}</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-line">
        <ColorStepper palette={palette} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {palette.swatches.map(([name, hex]) => (
          <div key={hex} className="flex items-center gap-2 border border-line bg-surface/5 px-2.5 py-1.5">
            <span className="h-3 w-3 border border-white/10" style={{ backgroundColor: hex }} />
            <span className="font-mono text-[0.38rem] uppercase tracking-[0.12em] text-void/60">{name}</span>
            <span className="font-mono text-[0.34rem] uppercase tracking-[0.1em] text-void/30">{hex}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ComoColorLabPreview() {
  return (
    <div className="min-h-screen bg-bone text-void">
      <header className="sticky top-0 z-50 border-b border-line bg-bone/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="compact" className="text-void" />
            <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-void/45 sm:inline">Cómo funciona / colores</span>
          </div>
          <nav className="order-3 flex w-full gap-4 overflow-x-auto font-mono text-[0.44rem] uppercase tracking-[0.12em] text-void/45 sm:order-2 sm:w-auto">
            {PALETTES.map((palette) => (
              <a key={palette.id} href={`#como-${palette.id}`} className="shrink-0 hover:text-acid">{palette.id}</a>
            ))}
          </nav>
          <div className="order-2 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] sm:order-3">
            <Link href="/preview/como-4" className="text-void/45 hover:text-void">Cómo funciona</Link>
            <Link href="/preview/labs" className="text-void/45 hover:text-void">Laboratorio</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-void px-5 pb-12 pt-16 text-bone lg:px-8 lg:pt-20">
        <div className="chrome-grid absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">Cómo funciona / color</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,6rem)] uppercase leading-[0.84] tracking-[-0.02em]">
            Cuatro colores.
            <br />
            <span className="italic text-acid">Mismo proceso.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-bone/45">
            La sección de los tres pasos también puede cambiar de temperatura. Elige una y la aplico al home.
          </p>
          <div className="mt-7 grid gap-2 sm:grid-cols-4">
            {PALETTES.map((palette) => (
              <a key={palette.id} href={`#como-${palette.id}`} className="border border-line bg-surface/5 p-3 transition hover:border-acid/60 hover:bg-surface/10">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5" style={{ backgroundColor: palette.swatches[2][1] }} />
                  <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">{palette.id}</span>
                </span>
                <span className="mt-2 block font-display text-[1rem] uppercase leading-none text-bone">{palette.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1320px] space-y-12 px-5 py-12 lg:px-8 lg:py-16">
        {PALETTES.map((palette) => (
          <PaletteCard key={palette.id} palette={palette} />
        ))}
      </main>

      <section className="bg-void px-5 py-12 text-bone lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 border border-acid/50 bg-acid/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">Elige una</p>
            <p className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[0.9] text-bone">Dime 01, 02, 03 o 04.</p>
          </div>
          <Link href="/" className="inline-flex h-11 items-center border border-bone/25 px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-acid hover:text-acid">
            Ver home actual
          </Link>
        </div>
      </section>
    </div>
  );
}
