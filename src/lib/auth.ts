import { cookies, headers } from "next/headers";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { clientIpFromHeaders } from "./http";

const COOKIE_NAME = "novix_session";
const SESSION_DAYS = 7;

export type AdminSession = {
  id: string;
  email: string;
  name: string;
  role: string;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(adminId: string, userAgent?: string | null) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await prisma.session.create({
    data: {
      id: hashToken(token),
      adminId,
      expiresAt,
      userAgent: userAgent?.slice(0, 200) ?? null,
    },
  });
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
  return { token, expiresAt };
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { id: hashToken(token) } });
  }
  store.delete(COOKIE_NAME);
}

/** Cierra todas las sesiones del admin menos la actual. */
export async function revokeOtherSessions(adminId: string): Promise<number> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return 0;
  const result = await prisma.session.deleteMany({
    where: { adminId, NOT: { id: hashToken(token) } },
  });
  return result.count;
}

/** Identificador (ya hasheado) de la sesión actual, para marcarla en la lista. */
export async function currentSessionId(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return token ? hashToken(token) : null;
}

export async function getSession(): Promise<AdminSession | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { id: hashToken(token) },
    include: { admin: true },
  });
  if (!session) return null;
  if (session.expiresAt.getTime() < Date.now()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => undefined);
    return null;
  }
  if (!session.admin.active) return null;

  return {
    id: session.admin.id,
    email: session.admin.email,
    name: session.admin.name,
    role: session.admin.role,
  };
}

export async function requireAdmin(): Promise<AdminSession | null> {
  return getSession();
}

export async function getRequestMeta() {
  const headerStore = await headers();
  return {
    userAgent: headerStore.get("user-agent"),
    ip: clientIpFromHeaders(headerStore),
  };
}

export async function logAudit(params: {
  actor: string;
  action: string;
  entity: string;
  entityId?: string;
  detail?: unknown;
}) {
  await prisma.auditLog.create({
    data: {
      actor: params.actor,
      action: params.action,
      entity: params.entity,
      entityId: params.entityId ?? null,
      detail: params.detail ? JSON.stringify(params.detail).slice(0, 2000) : null,
    },
  });
}
