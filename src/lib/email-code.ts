import { createHash, randomInt } from "node:crypto";

export const EMAIL_CODE_LENGTH = 6;
export const EMAIL_CODE_TTL_MINUTES = 10;
export const EMAIL_CODE_MAX_ATTEMPTS = 5;
export const EMAIL_CODE_PURPOSE = "password_reset";

/** Código numérico de 6 dígitos; el rango real es lo que cabe en un correo. */
export function generateEmailCode(): string {
  return String(randomInt(0, 10 ** EMAIL_CODE_LENGTH)).padStart(EMAIL_CODE_LENGTH, "0");
}

/** Solo dígitos: el usuario puede pegarlo con espacios o guiones. */
export function normalizeEmailCode(code: string): string {
  return code.replace(/\D/g, "").slice(0, EMAIL_CODE_LENGTH);
}

/**
 * El id del registro hace de sal: el mismo código en dos cuentas produce hashes
 * distintos, así que una tabla precalculada de 10^6 combinaciones no sirve.
 */
export function hashEmailCode(recordId: string, code: string): string {
  return createHash("sha256").update(`${recordId}:${normalizeEmailCode(code)}`).digest("hex");
}

export function emailCodeMatches(recordId: string, codeHash: string, code: string): boolean {
  const normalized = normalizeEmailCode(code);
  if (normalized.length !== EMAIL_CODE_LENGTH) return false;
  return hashEmailCode(recordId, normalized) === codeHash;
}

export function emailCodeExpiry(from: Date = new Date()): Date {
  return new Date(from.getTime() + EMAIL_CODE_TTL_MINUTES * 60 * 1000);
}

export function emailCodeIsUsable(record: {
  usedAt: Date | null;
  expiresAt: Date;
  attempts: number;
}, now: Date = new Date()): boolean {
  return !record.usedAt && record.expiresAt > now && record.attempts < EMAIL_CODE_MAX_ATTEMPTS;
}
