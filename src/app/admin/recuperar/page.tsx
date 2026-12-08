import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { EmailRecoveryForm } from "@/components/admin/EmailRecoveryForm";
import { RecoveryForm } from "@/components/admin/RecoveryForm";
import { Logo } from "@/components/brand/Logo";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Recuperar acceso",
  robots: { index: false, follow: false },
};

const TAB =
  "flex-1 border px-3 py-2 text-center font-mono text-[0.58rem] uppercase tracking-[0.12em] transition";

export default async function AdminRecoveryPage({
  searchParams,
}: {
  searchParams: Promise<{ metodo?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/admin");

  const byStoredCode = (await searchParams).metodo === "codigo";

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Logo variant="horizontal" />
        </div>
        <span className="eyebrow text-acid">Recuperar acceso</span>
        <h1 className="display mt-3 text-4xl text-bone">Sin llaves, sin pánico</h1>
        <p className="mt-3 text-sm leading-relaxed text-bone/45">
          {byStoredCode
            ? "Usa uno de los códigos que guardaste en Seguridad. No hace falta el correo ni el teléfono del segundo factor."
            : "Te mandamos un código de 6 dígitos al correo del administrador. Con ese código entras y pones una contraseña nueva."}
        </p>

        <div className="mt-7 flex gap-2">
          <Link
            href="/admin/recuperar"
            aria-current={!byStoredCode ? "page" : undefined}
            className={`${TAB} ${
              !byStoredCode
                ? "border-acid/60 bg-acid/10 text-acid"
                : "border-line text-bone/40 hover:text-bone"
            }`}
          >
            Código por correo
          </Link>
          <Link
            href="/admin/recuperar?metodo=codigo"
            aria-current={byStoredCode ? "page" : undefined}
            className={`${TAB} ${
              byStoredCode
                ? "border-acid/60 bg-acid/10 text-acid"
                : "border-line text-bone/40 hover:text-bone"
            }`}
          >
            Código guardado
          </Link>
        </div>

        <div className="mt-6">{byStoredCode ? <RecoveryForm /> : <EmailRecoveryForm />}</div>

        <div className="mt-6 grid gap-2">
          <Link
            href="/admin/login"
            className="flex items-center justify-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/40 transition hover:text-bone"
          >
            Volver al inicio de sesión
          </Link>
          <p className="text-center text-[0.65rem] leading-relaxed text-bone/40">
            ¿Sin correo ni códigos? Restablece la contraseña desde el servidor con
            <span className="font-mono"> npm run admin:password</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
