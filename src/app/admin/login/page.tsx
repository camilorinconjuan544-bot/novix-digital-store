import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Acceso administrativo",
  robots: { index: false, follow: false },
};

const MODULES = ["Productos", "Pedidos", "Clientes", "Promociones", "Analíticas"];

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-[#0b0b10] p-10 text-[#e8e6ea] lg:flex xl:p-12">
        <div className="chrome-grid absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute inset-x-0 top-[58%] overflow-hidden opacity-[0.035]">
          <div className="marquee-track-slow flex w-max items-center gap-8 whitespace-nowrap font-display text-[9rem] uppercase leading-none text-[#e8e6ea]">
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index} className="flex items-center gap-8">
                NØVIX <span className="text-[#a78bfa]">/</span> CONTROL <span className="text-[#a78bfa]">/</span>
              </span>
            ))}
          </div>
        </div>
        <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[0.42rem] uppercase tracking-[0.24em] text-[#e8e6ea]/35 [writing-mode:vertical-rl] lg:block">
          Acceso / 05 / NØVIX
        </span>

        <div className="relative flex items-start justify-between gap-4">
          <Logo variant="full" tone="dark" className="w-56" />
          <span className="flex items-center gap-2 border border-white/20 px-2.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-[#e8e6ea]/75">
            <span className="pulse-dot h-1.5 w-1.5 bg-[#a78bfa]" />
            Admin / 05
          </span>
        </div>

        <div className="relative grid items-center gap-8 py-8 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-[#a78bfa]">Administración / 05</p>
            <h1 className="display mt-3 text-[clamp(3rem,6.4vw,6rem)] leading-[0.84] text-[#e8e6ea]">
              Control
              <br />
              <span className="italic text-[#a78bfa]">total.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#e8e6ea]/65">
              Gestiona productos, pedidos y operación desde un solo acceso.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <span className="h-px w-16 bg-[#a78bfa]" />
              <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#e8e6ea]/75">Consola + editorial</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {MODULES.map((module) => (
                <span
                  key={module}
                  className="border border-white/20 px-2 py-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#e8e6ea]/75"
                >
                  {module}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-56 items-center justify-center xl:w-64">
            <div
              className="spin-slow absolute inset-3 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(139,92,246,0.55),transparent_30%,rgba(76,29,149,0.65),transparent_60%)] blur-2xl"
              aria-hidden
            />
            <div className="chrome-orb absolute h-40 w-40 rounded-full opacity-50" aria-hidden />
            <div className="chrome-sheen absolute h-40 w-40 rounded-full opacity-35" aria-hidden />
            <div
              className="spin-slow absolute h-52 w-52 rounded-full border border-dashed border-white/20"
              style={{ animationDuration: "22s" }}
              aria-hidden
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a78bfa] shadow-[0_0_18px_#a78bfa]" />
            </div>
            <div
              className="spin-slow absolute h-44 w-44 rounded-full border border-white/10"
              style={{ animationDuration: "30s", animationDirection: "reverse" }}
              aria-hidden
            >
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-electric" />
            </div>
            <span className="relative font-display text-[4.5rem] uppercase leading-none tracking-[-0.04em] text-[#e8e6ea]/90 drop-shadow-[0_0_26px_rgba(139,92,246,0.25)]">
              NØ
            </span>
          </div>
        </div>

        <div className="relative flex items-end justify-between gap-4 border-t border-white/10 pt-4">
          <div className="relative w-48 overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-4 whitespace-nowrap font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#e8e6ea]/75">
              {Array.from({ length: 4 }, (_, index) => (
                <span key={index} className="flex items-center gap-4">
                  Control <span className="h-1 w-1 bg-[#a78bfa]" /> Operación <span className="h-1 w-1 bg-[#a78bfa]" />
                </span>
              ))}
            </div>
          </div>
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-[#e8e6ea]/60">NØVIX / 05</span>
        </div>
      </div>

      <div className="flex min-h-screen items-center justify-center border-t border-white/10 bg-void px-5 py-12 text-bone sm:px-8 lg:border-l lg:border-t-0 lg:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-10 flex items-center justify-between lg:hidden">
            <Logo variant="horizontal" tone="dark" />
            <span className="flex items-center gap-2 border border-line px-2.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-bone/35">
              <span className="pulse-dot h-1.5 w-1.5 bg-[#a78bfa]" />
              Admin / 05
            </span>
          </div>

          <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-bone/35">01 / Credenciales</p>
          <h1 className="mt-2 font-display text-3xl uppercase text-bone">Ingresa</h1>
          <p className="mt-3 text-sm leading-relaxed text-bone/45">
            Accede con tu cuenta administrativa para gestionar la tienda.
          </p>

          <div className="mt-8">
            <LoginForm />
          </div>

          <Link
            href="/"
            className="mt-8 flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35 transition hover:text-bone"
          >
            <Icon name="arrowRight" size={12} className="rotate-180" />
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
