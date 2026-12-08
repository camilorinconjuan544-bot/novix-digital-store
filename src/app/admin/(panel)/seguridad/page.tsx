import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatSecretForDisplay, parseBackupCodes } from "@/lib/totp";
import { SecuritySettings } from "@/components/admin/SecuritySettings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seguridad",
  robots: { index: false, follow: false },
};

export default async function SecurityPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const admin = await prisma.adminUser.findUnique({
    where: { id: session.id },
    select: { totpEnabledAt: true, totpSecret: true, totpBackupCodes: true, lastLoginAt: true },
  });

  const enabled = Boolean(admin?.totpEnabledAt);
  const pendingSecret =
    !enabled && admin?.totpSecret ? formatSecretForDisplay(admin.totpSecret) : null;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-mono text-2xl font-bold uppercase tracking-tight text-bone">Seguridad</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bone/50">
          Protege el acceso al panel. La contraseña sola no basta si el correo se filtra.
        </p>
      </header>

      <SecuritySettings
        enabled={enabled}
        pendingSecret={pendingSecret}
        backupCodesRemaining={parseBackupCodes(admin?.totpBackupCodes ?? null).length}
      />
    </div>
  );
}
