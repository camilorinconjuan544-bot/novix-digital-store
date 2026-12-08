import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/admin/LoginForm";
import { Mascot } from "@/components/brand/Mascot";
import { Logo } from "@/components/brand/Logo";
import { getSession } from "@/lib/auth";
import { safeNextPath } from "@/lib/http";

export const metadata: Metadata = {
  title: "Acceso administrativo",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; recuperado?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/admin");
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const recovered = params.recuperado === "1";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden border-r border-line bg-[#0A0810] lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_30%,rgba(160,32,240,0.28),transparent_65%)]" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Logo variant="full" className="w-48" />
          <div className="relative mx-auto max-w-sm">
            <Mascot variant="support" className="w-full" />
          </div>
          <div>
            <p className="font-display text-3xl uppercase leading-tight text-bone">
              Control total
              <br />
              <span className="text-acid">del catálogo.</span>
            </p>
            <p className="mt-3 max-w-xs font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.14em] text-bone/35">
              Productos · pedidos · clientes · promociones · analíticas
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo variant="horizontal" />
          </div>
          <span className="eyebrow text-acid">Acceso privado</span>
          <h1 className="display mt-3 text-4xl text-bone">Panel NØVIX</h1>
          <p className="mt-2 text-sm text-bone/45">
            Ingresa con tu cuenta administrativa para gestionar la tienda.
          </p>
          {recovered && (
            <p
              role="status"
              className="mt-6 border border-acid/40 bg-acid/10 px-3 py-2 text-[0.75rem] leading-relaxed text-acid"
            >
              Contraseña actualizada. Entra con la nueva; ese código de recuperación ya no sirve.
            </p>
          )}
          <div className="mt-8">
            <LoginForm next={next} />
          </div>
          <Link
            href="/"
            className="mt-6 flex items-center justify-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/30 transition hover:text-bone"
          >
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
