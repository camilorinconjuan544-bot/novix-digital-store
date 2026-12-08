import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { RecoveryForm } from "@/components/admin/RecoveryForm";
import { Logo } from "@/components/brand/Logo";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Recuperar acceso",
  robots: { index: false, follow: false },
};

export default async function AdminRecoveryPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Logo variant="horizontal" />
        </div>
        <span className="eyebrow text-acid">Recuperar acceso</span>
        <h1 className="display mt-3 text-4xl text-bone">Sin llaves, sin pánico</h1>
        <p className="mt-3 text-sm leading-relaxed text-bone/45">
          Cambia tu contraseña con uno de los códigos de recuperación que guardaste. No hace falta
          el teléfono del segundo factor ni acceso al correo.
        </p>

        <div className="mt-8">
          <RecoveryForm />
        </div>

        <div className="mt-6 grid gap-2">
          <Link
            href="/admin/login"
            className="flex items-center justify-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/40 transition hover:text-bone"
          >
            Volver al inicio de sesión
          </Link>
          <p className="text-center text-[0.65rem] leading-relaxed text-bone/40">
            ¿No guardaste códigos? Restablece la contraseña desde la base de datos con
            <span className="font-mono"> npm run admin:password</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
