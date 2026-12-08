import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TeamManager } from "@/components/admin/TeamManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Equipo",
  robots: { index: false, follow: false },
};

const stamp = (date: Date) =>
  new Intl.DateTimeFormat("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Mexico_City",
  }).format(date);

export default async function TeamPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  if (session.role !== "owner") {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="font-mono text-2xl font-bold uppercase tracking-tight text-bone">Equipo</h1>
        </header>
        <p className="max-w-xl border border-line bg-bone/[0.02] px-4 py-3 text-sm leading-relaxed text-bone/60">
          Solo el propietario de la tienda puede crear usuarios y cambiar sus accesos. Pídele que te
          dé permiso si necesitas gestionar al equipo.
        </p>
      </div>
    );
  }

  const members = await prisma.adminUser.findMany({
    orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      active: true,
      lastLoginAt: true,
      totpEnabledAt: true,
      createdAt: true,
    },
  });

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-mono text-2xl font-bold uppercase tracking-tight text-bone">Equipo</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bone/50">
          Quién puede entrar al panel y con qué permisos. El propietario reparte accesos; un
          administrador gestiona la tienda pero no toca al equipo.
        </p>
      </header>

      <TeamManager
        currentId={session.id}
        members={members.map((member) => ({
          id: member.id,
          name: member.name,
          email: member.email,
          role: member.role,
          active: member.active,
          twoFactor: Boolean(member.totpEnabledAt),
          lastLoginAt: member.lastLoginAt ? stamp(member.lastLoginAt) : null,
          createdAt: stamp(member.createdAt),
        }))}
      />
    </div>
  );
}
