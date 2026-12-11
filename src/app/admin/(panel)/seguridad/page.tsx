import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentSessionId, getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatSecretForDisplay, parseBackupCodes } from "@/lib/totp";
import { describeUserAgent } from "@/lib/device";
import { SecuritySettings } from "@/components/admin/SecuritySettings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seguridad",
  robots: { index: false, follow: false },
};

const stamp = (date: Date) =>
  new Intl.DateTimeFormat("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Mexico_City",
  }).format(date);

export default async function SecurityPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const [admin, sessions, currentId] = await Promise.all([
    prisma.adminUser.findUnique({
      where: { id: session.id },
      select: { totpEnabledAt: true, totpSecret: true, totpBackupCodes: true, lastLoginAt: true },
    }),
    prisma.session.findMany({
      where: { adminId: session.id, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "desc" },
      select: { id: true, createdAt: true, expiresAt: true, userAgent: true },
    }),
    currentSessionId(),
  ]);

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
        lastLoginAt={admin?.lastLoginAt ? stamp(admin.lastLoginAt) : null}
        sessions={sessions.map((entry) => ({
          id: entry.id,
          device: describeUserAgent(entry.userAgent),
          startedAt: stamp(entry.createdAt),
          expiresAt: stamp(entry.expiresAt),
          current: entry.id === currentId,
        }))}
      />
    </div>
  );
}
