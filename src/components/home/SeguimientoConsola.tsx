import { OrderLookupForm } from "@/app/pedido/OrderLookupForm";
import { ProgressTracker } from "@/components/affectui/progress-tracker";
import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/whatsapp";

const TRACK = [
  { n: "01", title: "Pedido recibido", time: "10:42", state: "done", text: "Folio emitido y compra registrada." },
  { n: "02", title: "Pago validado", time: "10:48", state: "done", text: "Una persona revisó el comprobante." },
  { n: "03", title: "Activando señal", time: "10:51", state: "active", text: "Estamos configurando tu acceso." },
  { n: "04", title: "Listo", time: "—", state: "pending", text: "Te avisamos por WhatsApp cuando quede activo." },
] as const;

const PROGRESS_STEPS = TRACK.map((step) => ({
  id: step.n,
  label: step.title,
  done: step.state === "done",
}));

export function SeguimientoConsola() {
  return (
    <section
      id="seguimiento"
      className="relative scroll-mt-28 overflow-hidden bg-bone px-5 py-20 text-void lg:px-8 lg:py-28"
    >
      <div className="chrome-grid absolute inset-0 opacity-15" />
      <div className="relative mx-auto grid max-w-[1280px] items-start gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#4c1d95]">04 / Seguimiento</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4.6rem)] uppercase leading-[0.88] text-void">
            Consulta
            <br />
            <span className="italic text-[#4c1d95]">tu pedido.</span>
          </h2>
          <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-void/45">
            Ingresa el folio que te enviamos por WhatsApp. Verás el estado real, el pago validado y el avance de la activación.
          </p>
          <OrderLookupForm tone="dark" />
          <p className="mt-3 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-void/30">
            Ejemplo: NX-8F2K · también puedes escribirnos por WhatsApp
          </p>
          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 border border-void/20 px-4 py-2.5 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-void/55 transition hover:border-acid hover:text-[#4c1d95]"
          >
            <Icon name="whatsapp" size={14} />
            Hablar con una persona
          </a>
        </div>

        <div className="border border-bone/15 bg-[#101014] p-5">
          <div className="flex items-center justify-between border-b border-bone/10 pb-3">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/70">Estado del pedido</p>
            <span className="flex items-center gap-1.5 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-acid">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              live
            </span>
          </div>

          <div className="affect-hud mt-4">
            <ProgressTracker title="Activación" steps={PROGRESS_STEPS} autoPlay={false} />
          </div>

          <div className="mt-5 border-t border-bone/10 pt-4">
            <div className="flex items-center justify-between font-mono text-[0.4rem] uppercase tracking-[0.14em] text-bone/30">
              <span>Detalle del pedido</span>
              <span className="text-acid">NX-8F2K</span>
            </div>
            {TRACK.map((step, index) => (
              <div key={step.n} className="relative flex gap-4 pb-6 last:pb-0">
                {index < TRACK.length - 1 && (
                  <span
                    className={`absolute left-[10px] top-5 h-full w-px ${
                      step.state === "done" ? "bg-electric/50" : "bg-bone/15"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 mt-0.5 flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full border text-[0.38rem] ${
                    step.state === "done"
                      ? "border-electric bg-electric text-white"
                      : step.state === "active"
                        ? "pulse-dot border-acid bg-acid text-bone"
                        : "border-bone/20 bg-transparent text-bone/30"
                  }`}
                >
                  {step.state === "done" ? "✓" : ""}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p
                      className={`font-mono text-[0.56rem] uppercase tracking-[0.1em] ${
                        step.state === "pending" ? "text-bone/30" : "text-bone/80"
                      }`}
                    >
                      {step.n} / {step.title}
                    </p>
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-bone/30">{step.time}</span>
                  </div>
                  <p
                    className={`mt-1 text-[0.68rem] leading-relaxed ${
                      step.state === "pending" ? "text-bone/25" : "text-bone/40"
                    }`}
                  >
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-bone/10 pt-3 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-bone/30">
            <span>Folio NX-8F2K</span>
            <span className="text-acid">señal activa</span>
          </div>
        </div>
      </div>
    </section>
  );
}
