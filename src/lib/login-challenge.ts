import { createHmac, timingSafeEqual } from "node:crypto";

const TTL_MS = 5 * 60 * 1000;

/**
 * Reto firmado que viaja entre el paso de contraseña y el de 2FA. Evita
 * reenviar la contraseña y sobrevive a que el formulario se vacíe entre pasos.
 * La clave es el hash de la contraseña: si cambia, los retos viejos mueren.
 */
export function createLoginChallenge(adminId: string, key: string, now = Date.now()): string {
  const expiresAt = now + TTL_MS;
  const payload = `${adminId}.${expiresAt}`;
  return `${payload}.${sign(payload, key)}`;
}

export function parseLoginChallenge(token: string): { adminId: string; expiresAt: number } | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [adminId, rawExpires] = parts;
  const expiresAt = Number(rawExpires);
  if (!adminId || !Number.isFinite(expiresAt)) return null;
  return { adminId, expiresAt };
}

export function verifyLoginChallenge(token: string, key: string, now = Date.now()): string | null {
  const parsed = parseLoginChallenge(token);
  if (!parsed || parsed.expiresAt < now) return null;

  const expected = Buffer.from(sign(`${parsed.adminId}.${parsed.expiresAt}`, key));
  const received = Buffer.from(token.split(".")[2]);
  if (expected.length !== received.length) return null;
  return timingSafeEqual(expected, received) ? parsed.adminId : null;
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}
