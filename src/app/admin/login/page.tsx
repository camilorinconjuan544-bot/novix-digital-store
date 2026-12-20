import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/admin/LoginForm";
import { MascotSignal } from "@/components/brand/MascotSignal";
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
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden border-r border-line bg-surface lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_30%,rgba(124,58,237,0.28),transparent_65%)]" />
        <div className="chrome-grid absolute inset-0 opacity-50" />
        <div className="relative flex h-full flex-col justify-between p-10 xl:p-12">
          <div className="flex items-start justify-between gap-4">
            <Logo variant="full" className="w-48" />
            <span className="flex items-center gap-2 border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-bone/40">
              <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
              Admin / 01
            </span>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div
              className="chrome-orb absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
              aria-hidden
            />
            <div
              className="chrome-sheen absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
              aria-hidden
            />
            <MascotSignal className="relative w-full" label="NØVA, mascota de NØVIX" />
            <span className="absolute bottom-2 right-2 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-bone/30">
              NØVA / sistema
            </span>
          </div>

          <div>
            <p className="font-display text-3xl uppercase leading-tight text-bone">
              Control total
              <br />
              <span className="text-acid">del catálogo.</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {MODULES.map((module) => (
                <span
                  key={module}
                  className="border border-line bg-surface-2 px-2 py-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone/40"
                >
                  {module}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo variant="horizontal" />
          </div>

          <div className="flex items-center gap-2">
            <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
            <span className="eyebrow text-acid">Acceso privado</span>
          </div>
          <h1 className="display mt-3 text-4xl text-bone">Panel NØVIX</h1>
          <p className="mt-2 text-sm text-bone/45">
            Ingresa con tu cuenta administrativa para gestionar la tienda.
          </p>

          <div className="mt-8 border border-line bg-surface-2 p-5 shadow-[0_24px_60px_-36px_rgba(10,10,10,0.35)] sm:p-6">
            <LoginForm />
          </div>

          <Link
            href="/"
            className="mt-6 flex items-center justify-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/30 transition hover:text-bone"
          >
            <Icon name="arrowRight" size={12} className="rotate-180" />
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
