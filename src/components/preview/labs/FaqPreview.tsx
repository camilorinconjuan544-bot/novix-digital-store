"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { TextReveal } from "@/components/affectui/text-reveal";
import { NumberTicker } from "@/components/affectui/number-ticker";

type Item = { id: string; category: string; question: string; answer: string };

const ITEMS: Item[] = [
  { id: "01", category: "Compra", question: "¿Piden mi contraseña?", answer: "No. La activación se hace contigo y nunca pedimos acceso a tu cuenta. Si alguien te la pide a nombre de NØVIX, no es nuestro equipo." },
  { id: "02", category: "Tiempos", question: "¿Cuánto tarda la activación?", answer: "Depende del plan y de la plataforma. Te confirmamos el tiempo antes de pagar y te avisamos por WhatsApp cuando esté listo." },
  { id: "03", category: "Pagos", question: "¿Puedo pagar por Nequi?", answer: "Sí. También por transferencia Bancolombia, Daviplata o coordinando el medio por WhatsApp." },
  { id: "04", category: "Soporte", question: "¿Qué pasa si el servicio no queda activo?", answer: "Revisamos el caso. Si no podemos activarlo, devolvemos el monto por el mismo medio de pago." },
  { id: "05", category: "Privacidad", question: "¿Qué hacen con mis datos?", answer: "Usamos tu nombre, correo y WhatsApp solo para procesar y dar seguimiento al pedido. No vendemos ni compartimos tus datos con terceros ajenos a la operación." },
  { id: "06", category: "Compra", question: "¿Necesito crear una cuenta?", answer: "No. Puedes completar el pedido con tu nombre, correo y WhatsApp. Esos datos se usan para confirmar disponibilidad, coordinar el pago y darte seguimiento." },
  { id: "07", category: "Pagos", question: "¿El sitio cobra automáticamente?", answer: "No. El sitio genera el pedido y el folio; una persona del equipo valida el pago. No almacenamos datos de tarjetas ni procesamos pagos automáticos." },
  { id: "08", category: "Soporte", question: "¿Cómo doy seguimiento a mi pedido?", answer: "Con el folio que recibes al confirmar. Puedes abrir la página de seguimiento y ver el estado actualizado, o escribirnos por WhatsApp con el mismo folio." },
];

const CATEGORIES = ["Todas", ...Array.from(new Set(ITEMS.map((item) => item.category)))];

function Toggle({ open }: { open: boolean }) {
  return (
    <motion.span animate={{ rotate: open ? 45 : 0 }} className="flex h-7 w-7 shrink-0 items-center justify-center border border-current/20" aria-hidden="true">
      <Icon name="plus" size={14} />
    </motion.span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bone/95 text-void backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo variant="compact" className="text-void" />
          <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-void/45 sm:inline">FAQ / 4 mejoras</span>
        </div>
        <nav className="order-3 flex w-full gap-4 overflow-x-auto font-mono text-[0.44rem] uppercase tracking-[0.12em] text-void/45 sm:order-2 sm:w-auto">
          {["01", "02", "03", "04"].map((n) => <a key={n} href={`#faq-${n}`} className="shrink-0 hover:text-acid">{n}</a>)}
        </nav>
        <div className="order-2 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.12em] sm:order-3">
          <Link href="/preview/labs" className="text-void/45 hover:text-void">Laboratorio</Link>
          <Link href="/faq" className="text-acid hover:text-void">FAQ actual →</Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-void px-5 pb-14 pt-16 text-bone lg:px-8 lg:pb-20 lg:pt-24">
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="relative mx-auto max-w-[1280px]">
        <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">Preguntas frecuentes / propuesta</motion.p>
        <motion.h1 initial={reduce ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="mt-3 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,6.4rem)] uppercase leading-[0.84] tracking-[-0.02em]">
          Cuatro mejoras.
          <br />
          <span className="italic text-acid">La misma ayuda.</span>
        </motion.h1>
        <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-bone/45">La sección actual funciona, pero se siente plana. Estas cuatro direcciones usan Motion y affectUI para que las respuestas se lean mejor, sin volver a llenar la página de tarjetas.</p>
        <div className="mt-8 grid gap-2 sm:grid-cols-4">
          {[
            ["01", "Acordeón editorial", "Motion"],
            ["02", "Consola de ayuda", "affectUI"],
            ["03", "Mesa de respuestas", "Motion + affectUI"],
            ["04", "Centro de ayuda", "Motion + affectUI"],
          ].map(([n, name, tag]) => (
            <a key={n} href={`#faq-${n}`} className="group border border-line bg-surface/5 p-3 transition hover:border-acid/60 hover:bg-surface/10">
              <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">{n} / {tag}</span>
              <span className="mt-2 block font-display text-[1rem] uppercase leading-none text-bone group-hover:text-acid">{name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Editorial() {
  const [open, setOpen] = useState("01");
  const reduce = useReducedMotion();
  return (
    <section id="faq-01" className="relative scroll-mt-24 overflow-hidden border-b border-line bg-void px-5 py-16 text-bone lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[0.76fr_1.24fr] lg:items-start lg:gap-14">
        <div className="lg:self-start">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">01 / Motion</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.6rem)] uppercase leading-[0.86] text-bone">Acordeón<br /><span className="italic text-acid">editorial.</span></h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-bone/45">La misma información, pero con jerarquía: una pregunta abierta a la vez, números grandes y una línea que se mueve. El ojo sabe dónde está.</p>
          <div className="mt-6 flex items-end gap-4 border-y border-line py-4">
            <span className="font-display text-6xl leading-none text-acid">04</span>
            <span className="pb-1 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.12em] text-bone/35">preguntas<br />visibles</span>
            <span className="ml-auto flex items-center gap-2 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-acid"><span className="pulse-dot h-1.5 w-1.5 bg-acid" />abierto</span>
          </div>
          <Link href="/faq" className="mt-5 inline-flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-bone/50 transition hover:text-acid">Ver todas las preguntas<Icon name="arrowRight" size={13} /></Link>
        </div>
        <div className="border-t border-bone/15">
          {ITEMS.map((item) => {
            const expanded = open === item.id;
            return (
              <div key={item.id} className="border-b border-bone/15">
                <button type="button" onClick={() => setOpen(expanded ? "" : item.id)} aria-expanded={expanded} className={`group flex w-full items-start gap-4 py-5 text-left transition-colors ${expanded ? "bg-bone/[0.03]" : "hover:bg-bone/[0.03]"}`}>
                  <span className="mt-1 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-acid">{item.id}</span>
                  <span className="flex-1 font-display text-[clamp(1.25rem,2.2vw,1.9rem)] uppercase leading-[1.05] text-bone/85 transition group-hover:text-bone">{item.question}</span>
                  <Toggle open={expanded} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="flex gap-4 pb-6 pl-[2.1rem] pr-10"><span className="mt-2 h-px w-8 shrink-0 bg-acid" /><div><p className="max-w-xl text-[0.84rem] leading-relaxed text-bone/55">{item.answer}</p><span className="mt-3 inline-block font-mono text-[0.38rem] uppercase tracking-[0.14em] text-bone/25">{item.category} / NØVIX</span></div></div>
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

function Console() {
  const [open, setOpen] = useState("01");
  return (
    <section id="faq-02" className="relative scroll-mt-24 overflow-hidden border-b border-line bg-bone px-5 py-16 text-void lg:px-8 lg:py-24">
      <div className="chrome-grid absolute inset-0 opacity-20" />
      <div className="relative mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
        <div className="lg:self-start">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">02 / affectUI</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.6rem)] uppercase leading-[0.86] text-void">Consola de ayuda.</h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-void/45">Las respuestas como una consola de soporte: categoría, estado y una respuesta que se escribe al abrir. Menos tarjetas, más señal.</p>
          <div className="mt-6 flex items-end gap-4 border-y border-void/15 py-4">
            <span className="font-display text-6xl leading-none text-acid"><NumberTicker value={ITEMS.length} /></span>
            <span className="pb-1 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.12em] text-void/35">respuestas<br />en línea</span>
            <span className="ml-auto flex items-center gap-2 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-acid"><span className="pulse-dot h-1.5 w-1.5 bg-acid" />live</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">{["Compra", "Pagos", "Soporte", "Privacidad"].map((tag) => <span key={tag} className="border border-void/15 px-2.5 py-1.5 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-void/40">{tag}</span>)}</div>
        </div>
        <div className="border border-void/15 bg-[#111114] text-void">
          <div className="flex items-center justify-between border-b border-void/10 px-4 py-3"><span className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-void/60">NØVIX / SOPORTE</span><span className="flex items-center gap-2 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-acid"><span className="pulse-dot h-1.5 w-1.5 bg-acid" />señal estable</span></div>
          {ITEMS.map((item) => {
            const expanded = open === item.id;
            return (
              <div key={item.id} className="border-b border-void/10 last:border-b-0">
                <button type="button" onClick={() => setOpen(expanded ? "" : item.id)} aria-expanded={expanded} className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-void/[0.03]">
                  <span className="mt-0.5 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-acid">{item.id}</span>
                  <span className="flex-1"><span className="block font-mono text-[0.38rem] uppercase tracking-[0.14em] text-void/25">{item.category}</span><span className={`mt-1 block font-display text-[1.05rem] uppercase leading-none ${expanded ? "text-void" : "text-void/65"}`}>{item.question}</span></span>
                  <Toggle open={expanded} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="px-4 pb-4 pl-[2.35rem]"><TextReveal text={item.answer} by="word" stagger={18} duration={450} className="max-w-lg text-[0.76rem] leading-relaxed text-void/50" /></div></motion.div>}
                </AnimatePresence>
              </div>
            );
          })}
          <div className="flex items-center justify-between border-t border-void/10 px-4 py-3 font-mono text-[0.36rem] uppercase tracking-[0.12em] text-void/25"><span>folio / ayuda</span><span className="text-acid">respuesta humana</span></div>
        </div>
      </div>
    </section>
  );
}

function Mesa() {
  const [active, setActive] = useState(0);
  const item = ITEMS[active];
  const reduce = useReducedMotion();
  return (
    <section id="faq-03" className="relative scroll-mt-24 overflow-hidden border-b border-line bg-void px-5 py-16 text-bone lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div><p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">03 / Motion + affectUI</p><h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.6rem)] uppercase leading-[0.86] text-bone">Mesa de<br /><span className="italic text-acid">respuestas.</span></h2></div>
          <p className="max-w-sm text-[0.8rem] leading-relaxed text-bone/40">Una pregunta a la izquierda, una respuesta grande a la derecha. Cambia con un clic y se lee como una conversación, no como un archivo.</p>
        </div>
        <div className="mt-8 grid gap-3 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="border border-line bg-surface/5 p-2">
            {ITEMS.map((entry, index) => {
              const selected = active === index;
              return (
                <button key={entry.id} type="button" onClick={() => setActive(index)} className={`relative flex w-full items-center gap-3 px-3 py-3 text-left transition-colors ${selected ? "text-bone" : "text-bone/45 hover:text-bone"}`}>
                  {selected && <motion.span layoutId="faq-mesa-active" className="absolute inset-0 bg-void" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <span className="relative z-10 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-acid">{entry.id}</span>
                  <span className="relative z-10 flex-1 font-display text-[0.98rem] uppercase leading-none">{entry.question}</span>
                  <Icon name="arrowRight" size={12} className="relative z-10 opacity-40" />
                </button>
              );
            })}
          </div>
          <div className="relative min-h-[340px] border border-line bg-bone p-6 text-void sm:p-8">
            <div className="flex items-center justify-between border-b border-void/15 pb-3 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-void/35"><span>Respuesta / {item.id}</span><span className="text-acid">{item.category}</span></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={item.id} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
                <h3 className="mt-6 max-w-xl font-display text-[clamp(1.8rem,3.3vw,3rem)] uppercase leading-[0.92] text-void">{item.question}</h3>
                <TextReveal text={item.answer} by="word" stagger={18} duration={450} className="mt-5 max-w-xl text-[0.84rem] leading-relaxed text-void/50" />
                <div className="mt-8 flex items-center justify-between border-t border-void/15 pt-4"><span className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-void/30">{active + 1} / {ITEMS.length}</span><button type="button" onClick={() => setActive((value) => (value + 1) % ITEMS.length)} className="inline-flex items-center gap-2 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-void/50 transition hover:text-acid">Siguiente<Icon name="arrowRight" size={12} /></button></div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Centro() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [open, setOpen] = useState("01");
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return ITEMS.filter((item) => (category === "Todas" || item.category === category) && (!term || `${item.question} ${item.answer}`.toLowerCase().includes(term)));
  }, [category, query]);

  return (
    <section id="faq-04" className="relative scroll-mt-24 overflow-hidden border-b border-line bg-bone px-5 py-16 text-void lg:px-8 lg:py-24">
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div><p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">04 / Motion + affectUI</p><h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.6rem)] uppercase leading-[0.86] text-void">Centro de<br /><span className="italic text-acid">ayuda.</span></h2></div>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 border border-void/20 bg-surface px-3 py-3"><Icon name="search" size={15} className="shrink-0 text-acid" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar una duda…" className="w-full bg-transparent font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone outline-none placeholder:text-bone/30" /><span className="shrink-0 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-bone/40"><NumberTicker value={filtered.length} /></span></label>
            <div className="flex flex-wrap gap-1.5">{CATEGORIES.map((tag) => <button key={tag} type="button" onClick={() => setCategory(tag)} className={`border px-2.5 py-1.5 font-mono text-[0.38rem] uppercase tracking-[0.12em] transition ${category === tag ? "border-acid bg-acid text-void" : "border-void/15 text-void/40 hover:border-void/35 hover:text-void"}`}>{tag}</button>)}</div>
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const expanded = open === item.id;
              return (
                <motion.div layout key={item.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} className="border border-void/15 bg-surface">
                  <button type="button" onClick={() => setOpen(expanded ? "" : item.id)} aria-expanded={expanded} className="flex w-full items-start gap-3 p-4 text-left">
                    <span className="mt-0.5 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-acid">{item.id}</span>
                    <span className="flex-1"><span className="block font-mono text-[0.36rem] uppercase tracking-[0.14em] text-bone/40">{item.category}</span><span className="mt-1 block font-display text-[1.05rem] uppercase leading-none text-bone">{item.question}</span></span>
                    <Toggle open={expanded} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="px-4 pb-4 pl-[2.15rem] text-[0.78rem] leading-relaxed text-bone/55">{item.answer}</p></motion.div>}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        {filtered.length === 0 && <div className="mt-8 border border-void/15 bg-surface p-8 text-center"><p className="font-display text-2xl uppercase text-bone">Sin resultados.</p><p className="mt-2 text-[0.78rem] text-bone/50">Prueba con otra palabra o vuelve a “Todas”.</p></div>}
      </div>
    </section>
  );
}

export function FaqPreview() {
  return (
    <div className="min-h-screen bg-bone text-void">
      <Header />
      <Hero />
      <Editorial />
      <Console />
      <Mesa />
      <Centro />
      <section className="bg-void px-5 py-14 text-bone lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 border border-acid/50 bg-acid/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-acid">Elige una mejora</p><p className="mt-2 font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-[0.9] text-bone">Dime 01, 02, 03 o 04.</p></div>
          <div className="flex flex-wrap gap-2"><Link href="/faq" className="inline-flex h-11 items-center border border-bone/25 px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-acid hover:text-acid">Ver FAQ actual</Link><Link href="/preview/labs" className="inline-flex h-11 items-center border border-bone/25 px-4 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-acid hover:text-acid">Volver al laboratorio</Link></div>
        </div>
      </section>
    </div>
  );
}
