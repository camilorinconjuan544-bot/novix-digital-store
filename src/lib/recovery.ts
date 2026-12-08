import { createHash, randomBytes } from "node:crypto";

const CODE_BYTES = 8;

/**
 * 8 bytes (64 bits) en hexadecimal: imposible de adivinar por fuerza bruta y
 * todavía cómodo de teclear en cuatro grupos.
 */
export function generateRecoveryCodes(count = 8): string[] {
  return Array.from({ length: count }, () => {
    const hex = randomBytes(CODE_BYTES).toString("hex").toUpperCase();
    return (hex.match(/.{4}/g) ?? [hex]).join("-");
  });
}

/** Acepta el código con guiones, espacios o en minúsculas. */
export function normalizeRecoveryCode(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function hashRecoveryCode(code: string): string {
  return createHash("sha256").update(normalizeRecoveryCode(code)).digest("hex");
}

/** El hash del código que coincide, o `null` si ninguno sirve. */
export function matchRecoveryCode(hashes: string[], code: string): string | null {
  const normalized = normalizeRecoveryCode(code);
  if (!normalized) return null;
  const target = hashRecoveryCode(normalized);
  return hashes.includes(target) ? target : null;
}
