"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { Icon } from "@/components/ui/Icon";

const IDEAS = [
  { id: "01", label: "Consola negra", note: "Oscuro, directo, con la mascota como protagonista." },
  { id: "02", label: "Editorial", note: "Tipografía grande y formulario limpio sin tarjeta." },
  { id: "03", label: "Cristal", note: "Centrado, con vidrio, degradado cromado y mascota de fondo." },
  { id: "04", label: "Terminal", note: "Consola técnica, checks de seguridad y estética de sistema." },
] as const;

type IdeaId = (typeof IDEAS)[number]["id"];

function stop(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

function PreviewHeader({ idea, onChange }: { idea: IdeaId; onChange: (id: IdeaId) => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo variant="compact" className="text-bone" />
          <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted sm:inline">
            4 ideas · login admin
          </span>
        </div>
        <div className="no-scrollbar order-3 flex w-full gap-1 overflow-x-auto sm:order-2 sm:w-auto">
          {IDEAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              aria-pressed={idea === item.id}
              className={`shrink-0 border px-2.5 py-1.5 font-mono text-[0.46rem] uppercase tracking-[0.12em] transition ${
                idea === item.id
                  ? "border-acid bg-acid text-bone"
                  : "border-line text-bone/50 hover:border-bone/40 hover:text-bone"
              }`}
            >
              {item.id} · {item.label}
            </button>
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

function IdeaConsola() {
  return (
    <section className="relative min-h-[calc(100vh-104px)] overflow-hidden bg-bone text-void sm:min-h-[calc(100vh-64px)]">
      <div className="chrome-grid absolute inset-0 opacity-20" />
      <div className="relative grid min-h-[inherit] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-void/10 p-10 lg:flex xl:p-12">
          <div className="flex items-start justify-between gap-4">
            <Logo variant="full" className="w-48 text-void" />
            <span className="flex items-center gap-2 border border-void/15 px-2.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-void/40">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              01 / Consola
            </span>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="chrome-orb absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30" />
            <div className="chrome-sheen absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20" />
            <MascotSignal className="relative w-full" label="NØVA, mascota de NØVIX" />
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

            <form onSubmit={stop} className="mt-8 border border-void/15 bg-[#111114] p-5 shadow-[0_0_70px_-32px_#ff2e8b] sm:p-6">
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

function IdeaEditorial() {
  return (
    <section className="min-h-[calc(100vh-104px)] bg-void text-bone sm:min-h-[calc(100vh-64px)]">
      <div className="grid min-h-[inherit] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex flex-col justify-between overflow-hidden p-8 sm:p-12">
          <div className="flex items-start justify-between gap-4">
            <Logo variant="full" className="w-48 text-bone" />
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-bone/35">02 / Editorial</span>
          </div>

          <div className="relative py-10">
            <span className="pointer-events-none absolute -left-4 -top-10 font-display text-[12rem] leading-none text-bone/[0.04]">02</span>
            <p className="eyebrow relative text-electric">Administración</p>
            <h1 className="display relative mt-3 text-[clamp(3rem,8.8vw,8rem)] leading-[0.82] text-bone">
              Acceso
              <br />
              <span className="italic text-acid">privado.</span>
            </h1>
            <p className="relative mt-6 max-w-md text-sm leading-relaxed text-bone/45">
              Un solo lugar para controlar el catálogo, los pedidos y la operación de NØVIX.
            </p>
            <div className="relative mt-8 flex items-center gap-4">
              <span className="h-px w-16 bg-acid" />
              <span className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-bone/35">Solo personal autorizado</span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <MascotSignal className="h-40 w-auto opacity-80" label="NØVA, mascota de NØVIX" />
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-bone/25">NØVA / 02</span>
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

function IdeaCristal() {
  return (
    <section className="relative flex min-h-[calc(100vh-104px)] items-center justify-center overflow-hidden bg-[#07060c] px-5 py-14 text-void sm:min-h-[calc(100vh-64px)]">
      <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_20%_10%,rgba(124,58,237,0.45),transparent_60%),radial-gradient(60%_60%_at_90%_90%,rgba(53,224,240,0.18),transparent_60%)]" />
      <div className="chrome-grid absolute inset-0 opacity-30" />
      <MascotSignal className="pointer-events-none absolute -bottom-24 -right-20 h-[520px] w-auto opacity-10" />

      <div className="relative w-full max-w-md">
        <div className="flex items-center justify-between gap-4">
          <Logo variant="full" className="w-40 text-void" />
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-void/35">03 / Cristal</span>
        </div>

        <div className="mt-8 border border-void/15 bg-void/[0.06] p-6 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-8">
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

        <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-void/30">
          <span>NØVA / sistema seguro</span>
          <Link href="/admin/login" className="transition hover:text-void">Login actual →</Link>
        </div>
      </div>
    </section>
  );
}

function IdeaTerminal() {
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
            <ul className="mt-8 space-y-3 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-void/40">
              {["Cifrado en tránsito", "Cookie httpOnly", "Auditoría de accesos", "Sesión de administrador"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" size={12} className="text-acid" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between gap-4">
            <MascotSignal className="h-36 w-auto opacity-70" label="NØVA, mascota de NØVIX" />
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-void/20">NØVA / terminal</span>
          </div>
        </div>

        <div className="flex items-center justify-center px-5 py-14">
          <div className="w-full max-w-md border border-void/15 bg-[#0b0b0f] p-5 font-mono shadow-[0_0_80px_-40px_#35e0f0] sm:p-6">
            <div className="flex items-center justify-between border-b border-void/10 pb-3">
              <span className="flex items-center gap-2 text-[0.5rem] uppercase tracking-[0.14em] text-void/45">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                root@novix
              </span>
              <span className="text-[0.44rem] uppercase tracking-[0.14em] text-void/25">TTY / 04</span>
            </div>

            <p className="mt-4 text-[0.6rem] text-electric">$ login --admin</p>

            <form onSubmit={stop} className="mt-4 space-y-4">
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

            <p className="mt-4 border-t border-void/10 pt-3 text-[0.46rem] uppercase tracking-[0.12em] text-void/25">
              TLS 1.3 · cookie httpOnly · auditoría activa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdminLoginCuatroPreview() {
  const [idea, setIdea] = useState<IdeaId>("01");
  const active = IDEAS.find((item) => item.id === idea);

  return (
    <div className="min-h-screen bg-void text-bone">
      <PreviewHeader idea={idea} onChange={setIdea} />
      <div className="border-b border-line bg-surface px-4 py-2 sm:px-6">
        <p className="mx-auto max-w-[1440px] font-mono text-[0.48rem] uppercase tracking-[0.12em] text-muted">
          {active?.note}
        </p>
      </div>
      {idea === "01" && <IdeaConsola />}
      {idea === "02" && <IdeaEditorial />}
      {idea === "03" && <IdeaCristal />}
      {idea === "04" && <IdeaTerminal />}
    </div>
  );
}
