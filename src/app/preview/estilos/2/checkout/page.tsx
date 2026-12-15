import Link from "next/link";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { NeonFooter, NeonHeader, NeonPage, NeonStatusBar } from "../neon";

export default function NeonCheckoutPage() {
  return (
    <NeonPage>
      <NeonStatusBar />
      <NeonHeader active="Planes" />

      <section className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#00E5FF]">$ checkout --start</p>
            <h1 className="mt-2 font-display text-[clamp(2.2rem,4.6vw,4rem)] uppercase leading-none">
              Cierra la señal.
            </h1>
          </div>
          <Link
            href="/preview/estilos/2/catalogo"
            className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/35 transition hover:text-[#00E5FF]"
          >
            ← Seguir explorando
          </Link>
        </div>

        <div className="mt-6 flex items-center gap-3 font-mono text-[0.44rem] uppercase tracking-[0.14em]">
          <span className="flex items-center gap-2 text-[#00E5FF]">
            <span className="flex h-5 w-5 items-center justify-center border border-[#00E5FF] bg-[#00E5FF] text-[#06060A]">
              01
            </span>
            Datos
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="flex items-center gap-2 text-white/30">
            <span className="flex h-5 w-5 items-center justify-center border border-white/15">02</span>
            Pago
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="flex items-center gap-2 text-white/30">
            <span className="flex h-5 w-5 items-center justify-center border border-white/15">03</span>
            Listo
          </span>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="border border-white/12 bg-[#0B0B12] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/70">01 / Tus datos</p>
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-[#D8FF3E]">seguro</span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">Nombre</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full border border-white/15 bg-[#06060A] px-3 py-2.5 text-[0.72rem] text-white placeholder:text-white/20 focus:border-[#00E5FF] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">WhatsApp</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="300 000 0000"
                    className="mt-1.5 w-full border border-white/15 bg-[#06060A] px-3 py-2.5 text-[0.72rem] text-white placeholder:text-white/20 focus:border-[#00E5FF] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">Correo</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="tu@correo.com"
                    className="mt-1.5 w-full border border-white/15 bg-[#06060A] px-3 py-2.5 text-[0.72rem] text-white placeholder:text-white/20 focus:border-[#00E5FF] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">Ciudad</span>
                  <input
                    type="text"
                    name="city"
                    placeholder="Bogotá"
                    className="mt-1.5 w-full border border-white/15 bg-[#06060A] px-3 py-2.5 text-[0.72rem] text-white placeholder:text-white/20 focus:border-[#00E5FF] focus:outline-none"
                  />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/35">
                  Nota para el equipo
                </span>
                <textarea
                  name="note"
                  rows={3}
                  placeholder="Ej. activar en mi perfil principal"
                  className="mt-1.5 w-full resize-none border border-white/15 bg-[#06060A] px-3 py-2.5 text-[0.72rem] text-white placeholder:text-white/20 focus:border-[#00E5FF] focus:outline-none"
                />
              </label>
            </div>

            <div className="border border-white/12 bg-[#0B0B12] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/70">02 / Pago</p>
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-white/30">COP</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 border border-[#00E5FF]/60 bg-[#00E5FF]/5 p-4">
                  <input type="radio" name="payment" defaultChecked className="mt-0.5 accent-[#00E5FF]" />
                  <span>
                    <span className="block font-display text-[1.1rem] uppercase leading-none text-[#00E5FF]">Nequi</span>
                    <span className="mt-1 block text-[0.66rem] leading-relaxed text-white/45">
                      Transferencia inmediata desde tu celular.
                    </span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 border border-white/12 bg-[#06060A] p-4">
                  <input type="radio" name="payment" className="mt-0.5 accent-[#00E5FF]" />
                  <span>
                    <span className="block font-display text-[1.1rem] uppercase leading-none">Bancolombia</span>
                    <span className="mt-1 block text-[0.66rem] leading-relaxed text-white/45">
                      Transferencia o consignación a cuenta.
                    </span>
                  </span>
                </label>
              </div>
              <p className="mt-3 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.08em] text-white/30">
                Después de confirmar, te enviamos los datos de pago por WhatsApp. Una persona valida tu pedido.
              </p>
            </div>

            <label className="flex items-start gap-3 border border-white/12 bg-[#0B0B12] p-4">
              <input type="checkbox" defaultChecked className="mt-0.5 accent-[#00E5FF]" />
              <span className="text-[0.68rem] leading-relaxed text-white/45">
                Acepto las condiciones del servicio y entiendo que la activación se hace sobre mi propia cuenta, sin
                compartir contraseñas.
              </span>
            </label>

            <Link
              href="/preview/estilos/2/pedido/NVX-2048"
              className="block bg-[#00E5FF] px-5 py-4 text-center font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[#06060A] transition hover:bg-[#D8FF3E]"
            >
              Confirmar pedido →
            </Link>
            <p className="text-center font-mono text-[0.4rem] uppercase tracking-[0.12em] text-white/25">
              Pago validado por una persona · sin cargos automáticos
            </p>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="border border-white/12 bg-[#0B0B12] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/70">Resumen</p>
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-[#00E5FF]">01 señal</span>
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
              <div className="mt-4 space-y-2 border-t border-white/10 pt-3 font-mono text-[0.44rem] uppercase tracking-[0.08em] text-white/35">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$49.900</span>
                </div>
                <div className="flex justify-between">
                  <span>Activación</span>
                  <span className="text-[#D8FF3E]">Incluida</span>
                </div>
                <div className="flex justify-between">
                  <span>Soporte</span>
                  <span className="text-[#D8FF3E]">Incluido</span>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/35">Total</span>
                <span className="font-display text-[2rem] leading-none text-[#00E5FF]">$49.900</span>
              </div>
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="código promo"
                  className="min-w-0 flex-1 border border-white/15 bg-[#06060A] px-3 py-2 font-mono text-[0.46rem] uppercase tracking-[0.08em] text-white placeholder:text-white/20 focus:border-[#00E5FF] focus:outline-none"
                />
                <button className="border border-white/20 px-3 py-2 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-white/55 transition hover:border-[#00E5FF] hover:text-[#00E5FF]">
                  Aplicar
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden border border-[#00E5FF]/25 bg-[#0B0B12] p-5">
              <div className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-[#00E5FF]/10 blur-[50px]" />
              <div className="relative flex items-center gap-4">
                <div className="w-20 shrink-0" style={{ filter: "saturate(1.2) drop-shadow(0 0 18px rgba(0,229,255,0.3))" }}>
                  <MascotSignal className="h-20 w-auto" label="NØVA, mascota de NØVIX" />
                </div>
                <div>
                  <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-[#00E5FF]">NØVA confirma</p>
                  <p className="mt-1 text-[0.7rem] leading-relaxed text-white/45">
                    Revisamos tu pedido y te escribimos por WhatsApp para activar la señal.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-white/12 bg-[#06060A] p-4 font-mono text-[0.42rem] uppercase leading-relaxed tracking-[0.08em] text-white/30">
              <div className="flex justify-between">
                <span>Pago validado</span>
                <span className="text-[#D8FF3E]">humano</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Contraseñas</span>
                <span className="text-[#D8FF3E]">nunca</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Soporte</span>
                <span className="text-[#00E5FF]">WhatsApp</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <NeonFooter />
    </NeonPage>
  );
}
