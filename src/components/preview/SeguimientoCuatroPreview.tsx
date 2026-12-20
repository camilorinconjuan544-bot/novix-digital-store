"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/whatsapp";

const TRACK = [
  { n: "01", title: "Pedido recibido", time: "10:42", state: "done", text: "Folio emitido y compra registrada." },
  { n: "02", title: "Pago validado", time: "10:48", state: "done", text: "Una persona revisó el comprobante." },
  { n: "03", title: "Activando señal", time: "10:51", state: "active", text: "Estamos configurando tu acceso." },
  { n: "04", title: "Listo", time: "—", state: "pending", text: "Te avisamos por WhatsApp cuando quede activo." },
] as const;

const IDEAS = [
  { id: "01", label: "Consola", note: "Panel oscuro tipo terminal con estado en vivo." },
  { id: "02", label: "Ticket", note: "Comprobante físico con folio, sello y código de barras." },
  { id: "03", label: "Radar", note: "Visualización de señal y estado del pedido en cuatro pasos." },
  { id: "04", label: "Timeline", note: "Línea de tiempo editorial con detalle de cada etapa." },
] as const;

type IdeaId = (typeof IDEAS)[number]["id"];
type TrackState = (typeof TRACK)[number]["state"];

function LookupMock({ tone = "light", note = true }: { tone?: "light" | "dark"; note?: boolean }) {
  const [code, setCode] = useState("");
  const [sent, setSent] = useState("");
  const dark = tone === "dark";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = code.trim().toUpperCase();
    if (clean) setSent(clean);
  }

  return (
    <form onSubmit={onSubmit} className="mt-8">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Tu folio (ej. NX-8F2K)"
          aria-label="Folio del pedido"
          autoComplete="off"
          className={`chamfer-sm h-12 min-w-0 flex-1 border px-4 font-mono text-sm outline-none transition ${
            dark
              ? "border-void/20 bg-[#111114] text-void placeholder:text-void/25 focus:border-acid/60"
              : "border-line bg-void text-bone placeholder:text-bone/25 focus:border-electric/60"
          }`}
        />
        <button
          type="submit"
          className={`chamfer-sm inline-flex h-12 items-center justify-center gap-2 px-6 font-semibold uppercase tracking-[0.14em] transition ${
            dark ? "bg-acid text-bone hover:bg-[#db2777]" : "bg-electric text-white hover:bg-[#6d28d9]"
          }`}
        >
          Consultar
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
      {note && (
        <p className={`mt-3 font-mono text-[0.42rem] uppercase tracking-[0.12em] ${dark ? "text-void/30" : "text-muted"}`}>
          Ejemplo: NX-8F2K · también puedes escribirnos por WhatsApp
        </p>
      )}
      {sent && (
        <p className={`mt-2 font-mono text-[0.44rem] uppercase tracking-[0.12em] ${dark ? "text-acid" : "text-electric"}`}>
          Demo: consultaríamos {sent}
        </p>
      )}
    </form>
  );
}

function WhatsAppLink({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={whatsappLink("support")}
      target="_blank"
      rel="noopener noreferrer"
      className={`mt-5 inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[0.46rem] uppercase tracking-[0.14em] transition ${
        dark
          ? "border-void/20 text-void/55 hover:border-acid hover:text-acid"
          : "border-line text-bone/60 hover:border-electric hover:text-electric"
      }`}
    >
      <Icon name="whatsapp" size={14} />
      Hablar con una persona
    </a>
  );
}

function PreviewHeader({ idea, onChange }: { idea: IdeaId; onChange: (id: IdeaId) => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo variant="compact" className="text-bone" />
          <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted sm:inline">
            4 ideas · seguimiento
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
                  layoutId="active-seguimiento-idea"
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

function StatusDot({ state }: { state: TrackState }) {
  return (
    <span
      className={`relative z-10 mt-0.5 flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full border text-[0.38rem] ${
        state === "done"
          ? "border-electric bg-electric text-white"
          : state === "active"
            ? "pulse-dot border-acid bg-acid text-bone"
            : "border-line bg-surface text-muted"
      }`}
    >
      {state === "done" ? "✓" : ""}
    </span>
  );
}

function IdeaConsola() {
  return (
    <section className="relative overflow-hidden bg-bone px-5 py-20 text-void lg:px-8 lg:py-28">
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="relative mx-auto grid max-w-[1280px] items-start gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-acid">04 / Seguimiento</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4.6rem)] uppercase leading-[0.88] text-void">
            Consulta
            <br />
            <span className="italic text-acid">tu pedido.</span>
          </h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-void/45">
            Ingresa el folio que te enviamos por WhatsApp. Verás el estado real, el pago validado y el avance de la activación.
          </p>
          <LookupMock tone="dark" />
          <WhatsAppLink dark />
        </div>

        <div className="border border-void/15 bg-[#111114] p-5">
          <div className="flex items-center justify-between border-b border-void/10 pb-3">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-void/70">Estado del pedido</p>
            <span className="flex items-center gap-1.5 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              live
            </span>
          </div>
          <div className="mt-5">
            {TRACK.map((step, index) => (
              <div key={step.n} className="relative flex gap-4 pb-6 last:pb-0">
                {index < TRACK.length - 1 && (
                  <span className={`absolute left-[10px] top-5 h-full w-px ${step.state === "done" ? "bg-electric/50" : "bg-void/15"}`} />
                )}
                <StatusDot state={step.state} />
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className={`font-mono text-[0.56rem] uppercase tracking-[0.1em] ${step.state === "pending" ? "text-void/30" : "text-void/80"}`}>
                      {step.n} / {step.title}
                    </p>
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-void/30">{step.time}</span>
                  </div>
                  <p className={`mt-1 text-[0.68rem] leading-relaxed ${step.state === "pending" ? "text-void/25" : "text-void/40"}`}>
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-void/10 pt-3 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-void/30">
            <span>Folio NX-8F2K</span>
            <span className="text-acid">señal activa</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdeaTicket() {
  return (
    <section className="relative overflow-hidden bg-surface px-5 py-20 text-bone lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1280px] items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">04 / Seguimiento</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4.6rem)] uppercase leading-[0.88]">
            Consulta
            <br />
            <span className="italic text-acid">tu pedido.</span>
          </h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-muted">
            Tu compra tiene un folio. Búscalo aquí y mira el comprobante completo: pago validado, activación y estado final.
          </p>
          <LookupMock />
          <WhatsAppLink />
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="pointer-events-none absolute -inset-4 rounded-full bg-acid/10 blur-3xl" />
          <div className="relative -rotate-1 border border-line bg-void shadow-[0_28px_70px_-38px_rgba(10,10,10,0.35)]">
            <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-surface" />
            <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-surface" />

            <div className="flex items-center justify-between border-b border-dashed border-line p-5 font-mono text-[0.44rem] uppercase tracking-[0.14em]">
              <span className="text-muted">NØVIX / Folio</span>
              <span className="text-electric">NX-8F2K</span>
            </div>

            <div className="p-5">
              <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-muted">Estado actual</p>
              <p className="mt-1 font-display text-3xl uppercase leading-none">Señal activa.</p>
              <div className="mt-5 space-y-4">
                {TRACK.map((step, index) => (
                  <div key={step.n} className="flex gap-3">
                    <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.36rem] ${
                      step.state === "done"
                        ? "border-electric bg-electric text-white"
                        : step.state === "active"
                          ? "border-acid bg-acid text-bone"
                          : "border-line text-muted"
                    }`}>
                      {step.state === "done" ? "✓" : ""}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className={`font-mono text-[0.52rem] uppercase tracking-[0.1em] ${step.state === "pending" ? "text-muted" : "text-bone/80"}`}>
                          {step.title}
                        </p>
                        <span className="font-mono text-[0.38rem] text-muted">{step.time}</span>
                      </div>
                      {index === 2 && <p className="mt-1 text-[0.66rem] leading-relaxed text-muted">{step.text}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-dashed border-line p-5">
              <div>
                <p className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-muted">Emitido</p>
                <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-bone/70">Hoy / 10:42</p>
              </div>
              <span className="rotate-[-6deg] border border-acid px-2 py-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-acid">
                Señal activa
              </span>
            </div>

            <div className="flex items-end gap-[2px] border-t border-line px-5 py-4">
              {[8, 16, 10, 20, 7, 14, 18, 9, 22, 12, 16, 8, 19, 11, 24, 9, 15, 20, 7, 13, 18, 10, 21, 8, 16, 12].map((height, index) => (
                <span key={index} className="w-[2px] bg-bone/45" style={{ height }} />
              ))}
              <span className="ml-auto font-mono text-[0.38rem] uppercase tracking-[0.14em] text-muted">NØVIX / 04</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdeaRadar() {
  return (
    <section className="relative overflow-hidden bg-void px-5 py-20 text-bone lg:px-8 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-electric/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">04 / Seguimiento</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4.6rem)] uppercase leading-[0.88]">
              Consulta
              <br />
              <span className="italic text-acid">tu pedido.</span>
            </h2>
            <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-muted">
              El folio es tu coordenada. Escríbelo y mira la señal: pago validado, activación en curso y estado final.
            </p>
            <LookupMock />
            <WhatsAppLink />
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center">
            <div className="spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(124,58,237,0.32),transparent_35%,rgba(244,114,182,0.28),transparent_70%)] blur-2xl" />
            <div className="absolute inset-3 rounded-full border border-line" />
            <div className="absolute inset-10 rounded-full border border-dashed border-line" />
            <div className="spin-slow absolute inset-16 rounded-full border border-line" style={{ animationDuration: "24s" }} />
            <span className="absolute left-1/2 top-3 h-2 w-2 -translate-x-1/2 rounded-full bg-acid shadow-[0_0_18px_#f472b6]" />
            <span className="absolute bottom-6 right-12 h-1.5 w-1.5 rounded-full bg-electric" />
            <div className="relative z-10 border border-line bg-surface/85 p-6 text-center backdrop-blur">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-electric">Señal</p>
              <p className="mt-1 font-display text-4xl uppercase leading-none text-bone">Activa</p>
              <p className="mt-2 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-muted">NX-8F2K</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-4">
          {TRACK.map((step) => (
            <div key={step.n} className="border-t border-line pt-3">
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[0.44rem] uppercase tracking-[0.14em] ${step.state === "active" ? "text-acid" : "text-muted"}`}>
                  {step.n}
                </span>
                <span className="font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted">{step.time}</span>
              </div>
              <p className={`mt-2 font-mono text-[0.52rem] uppercase tracking-[0.08em] ${step.state === "pending" ? "text-muted" : "text-bone/75"}`}>
                {step.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IdeaTimeline() {
  return (
    <section className="bg-surface px-5 py-20 text-bone lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">04 / Seguimiento</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4.6rem)] uppercase leading-[0.88]">
            Consulta
            <br />
            <span className="italic text-acid">tu pedido.</span>
          </h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-muted">
            Ingresa el folio que te enviamos por WhatsApp. Verás el estado real, el pago validado y el avance de la activación.
          </p>
          <LookupMock />
          <WhatsAppLink />
        </div>

        <div className="border border-line bg-void p-5 sm:p-7">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/70">Estado del pedido</p>
            <span className="flex items-center gap-1.5 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">
              <span className="pulse-dot h-1.5 w-1.5 bg-electric" />
              live
            </span>
          </div>

          <div className="mt-6">
            {TRACK.map((step, index) => (
              <div key={step.n} className="relative flex gap-5 pb-8 last:pb-0">
                {index < TRACK.length - 1 && (
                  <span className={`absolute left-[19px] top-10 h-full w-px ${step.state === "done" ? "bg-electric/50" : "bg-line"}`} />
                )}
                <span className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border font-mono text-[0.44rem] ${
                  step.state === "done"
                    ? "border-electric bg-electric text-white"
                    : step.state === "active"
                      ? "border-acid bg-acid text-bone"
                      : "border-line bg-surface text-muted"
                }`}>
                  {step.state === "done" ? "✓" : step.n}
                </span>
                <div className="flex-1 pt-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className={`font-display text-[1.05rem] uppercase leading-none ${step.state === "pending" ? "text-muted" : "text-bone"}`}>
                      {step.title}
                    </p>
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-muted">{step.time}</span>
                  </div>
                  <p className={`mt-2 max-w-md text-[0.72rem] leading-relaxed ${step.state === "pending" ? "text-muted/70" : "text-muted"}`}>
                    {step.text}
                  </p>
                  {step.state === "active" && (
                    <span className="mt-3 inline-flex items-center gap-1.5 border border-acid/40 px-2 py-1 font-mono text-[0.38rem] uppercase tracking-[0.14em] text-acid">
                      <span className="pulse-dot h-1 w-1 bg-acid" />
                      En curso
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-line pt-4 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-muted">
            <span>Folio NX-8F2K</span>
            <span className="text-acid">señal activa</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeguimientoCuatroPreview() {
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
          <span>Home / Seguimiento</span>
          <span>Formulario demo · no consulta pedidos reales</span>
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
          {idea === "01" && <IdeaConsola />}
          {idea === "02" && <IdeaTicket />}
          {idea === "03" && <IdeaRadar />}
          {idea === "04" && <IdeaTimeline />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
