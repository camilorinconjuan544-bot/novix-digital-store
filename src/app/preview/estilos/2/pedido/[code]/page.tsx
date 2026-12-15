import Link from "next/link";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { NeonFooter, NeonHeader, NeonPage, NeonStatusBar } from "../../neon";

export default async function NeonOrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const orderCode = code.toUpperCase();

  const steps = [
    { n: "01", title: "Pago recibido", time: "10:42", note: "Registramos tu comprobante.", state: "done" },
    { n: "02", title: "Pago validado", time: "10:48", note: "Una persona confirmó la transferencia.", state: "done" },
    { n: "03", title: "Activando señal", time: "10:51", note: "Estamos configurando tu perfil.", state: "active" },
    { n: "04", title: "Listo", time: "—", note: "Te avisamos por WhatsApp.", state: "pending" },
  ];

  return (
    <NeonPage>
      <NeonStatusBar />
      <NeonHeader />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#00E5FF]/15 blur-[130px]" />
        <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#D8FF3E]/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1180px] px-5 py-10 lg:px-8 lg:py-16">
          <div className="flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/35">
            <Link href="/preview/estilos/2" className="transition hover:text-[#00E5FF]">
              NØVIX
            </Link>
            <span className="text-white/20">/</span>
            <span>Pedidos</span>
            <span className="text-white/20">/</span>
            <span className="text-[#00E5FF]">{orderCode}</span>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#D8FF3E]">
                <span className="est-pulse h-1.5 w-1.5 rounded-full bg-[#D8FF3E]" />
                Señal activa
              </div>
              <h1 className="mt-3 break-words font-display text-[clamp(2.4rem,5vw,4.6rem)] uppercase leading-[0.9]">
                Pedido <span className="text-[#00E5FF]">{orderCode}</span>
              </h1>
              <p className="mt-3 max-w-xl text-[0.86rem] leading-relaxed text-white/50">
                Tu pago fue validado y la señal está en proceso de activación. Te escribimos por WhatsApp en cuanto
                esté lista.
              </p>
            </div>
            <div className="border border-white/12 bg-[#0B0B12] px-4 py-3 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.1em] text-white/35">
              <div className="flex justify-between gap-8">
                <span>Estado</span>
                <span className="text-[#D8FF3E]">En proceso</span>
              </div>
              <div className="mt-1 flex justify-between gap-8">
                <span>Actualizado</span>
                <span>Hoy · 10:51</span>
              </div>
              <div className="mt-1 flex justify-between gap-8">
                <span>Entrega</span>
                <span className="text-[#00E5FF]">Hoy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8 lg:py-16">
        <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border border-white/12 bg-[#0B0B12] p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/70">$ track --order</p>
              <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-[#00E5FF]">live</span>
            </div>
            <div className="mt-5">
              {steps.map((step, index) => (
                <div key={step.n} className="relative flex gap-4 pb-7 last:pb-0">
                  {index < steps.length - 1 && (
                    <span
                      className={`absolute left-[9px] top-5 h-full w-px ${
                        step.state === "done" ? "bg-[#00E5FF]/50" : "bg-white/10"
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border text-[0.36rem] ${
                      step.state === "done"
                        ? "border-[#00E5FF] bg-[#00E5FF] text-[#06060A]"
                        : step.state === "active"
                          ? "est-pulse border-[#D8FF3E] bg-[#D8FF3E] text-[#06060A]"
                          : "border-white/20 bg-[#0B0B12] text-white/30"
                    }`}
                  >
                    {step.state === "done" ? "✓" : ""}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p
                        className={`font-mono text-[0.58rem] uppercase tracking-[0.1em] ${
                          step.state === "pending" ? "text-white/35" : "text-white/80"
                        }`}
                      >
                        {step.n} / {step.title}
                      </p>
                      <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-white/30">{step.time}</span>
                    </div>
                    <p className="mt-1 text-[0.7rem] leading-relaxed text-white/40">{step.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-white/12 bg-[#0B0B12] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/70">Pedido</p>
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-white/30">{orderCode}</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center font-display text-lg" style={{ background: "#E50914", color: "#FFFFFF" }}>
                  N
                </span>
                <div className="flex-1">
                  <div className="font-display text-[1.2rem] uppercase leading-none">Netflix</div>
                  <div className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-white/35">Plan 3 meses</div>
                </div>
                <span className="font-mono text-[0.6rem] text-white/60">$49.900</span>
              </div>
              <div className="mt-4 space-y-2 border-t border-white/10 pt-3 font-mono text-[0.42rem] uppercase tracking-[0.08em] text-white/35">
                <div className="flex justify-between">
                  <span>Cliente</span>
                  <span className="text-white/55">María C.</span>
                </div>
                <div className="flex justify-between">
                  <span>WhatsApp</span>
                  <span className="text-white/55">••• ••• 4821</span>
                </div>
                <div className="flex justify-between">
                  <span>Correo</span>
                  <span className="text-white/55">m•••@correo.com</span>
                </div>
                <div className="flex justify-between">
                  <span>Pago</span>
                  <span className="text-[#D8FF3E]">Nequi · validado</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 border border-white/20 px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white/55 transition hover:border-[#00E5FF] hover:text-[#00E5FF]">
                  Copiar código
                </button>
                <a
                  href="#"
                  className="flex-1 border border-[#00E5FF]/50 px-3 py-2 text-center font-mono text-[0.42rem] uppercase tracking-[0.12em] text-[#00E5FF] transition hover:bg-[#00E5FF] hover:text-[#06060A]"
                >
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden border border-[#00E5FF]/25 bg-[#0B0B12] p-5">
              <div className="pointer-events-none absolute -bottom-12 -right-8 h-44 w-44 rounded-full bg-[#00E5FF]/10 blur-[55px]" />
              <div className="relative flex items-center gap-4">
                <div className="w-20 shrink-0" style={{ filter: "saturate(1.2) drop-shadow(0 0 18px rgba(0,229,255,0.3))" }}>
                  <MascotSignal className="h-20 w-auto" label="NØVA, mascota de NØVIX" />
                </div>
                <div>
                  <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#00E5FF]">NØVA está en eso</p>
                  <p className="mt-1 text-[0.7rem] leading-relaxed text-white/45">
                    Si necesitas algo, escríbenos. Respondemos personas, no bots.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-white/12 bg-[#06060A] p-4 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.08em] text-white/30">
              <div className="flex justify-between">
                <span>Garantía</span>
                <span className="text-[#D8FF3E]">acompañamiento</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Contraseñas</span>
                <span className="text-[#D8FF3E]">nunca</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Cambios</span>
                <span className="text-[#00E5FF]">por WhatsApp</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <Link
            href="/preview/estilos/2/catalogo"
            className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/35 transition hover:text-[#00E5FF]"
          >
            ← Volver al catálogo
          </Link>
          <Link
            href="/preview/estilos/2/checkout"
            className="border border-white/20 px-4 py-2 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/55 transition hover:border-[#00E5FF] hover:text-[#00E5FF]"
          >
            Hacer otro pedido
          </Link>
        </div>
      </section>

      <NeonFooter />
    </NeonPage>
  );
}
