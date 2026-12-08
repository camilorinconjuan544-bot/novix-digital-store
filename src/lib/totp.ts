import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const DIGITS = 6;
const STEP_SECONDS = 30;

export const DEFAULT_ISSUER = "NØVIX DIGITAL STORE";

function base32Encode(buffer: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of buffer) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return output;
}

export function normalizeBase32(input: string): string {
  return input.toUpperCase().replace(/[^A-Z2-7]/g, "");
}

function base32Decode(input: string): Buffer {
  const clean = normalizeBase32(input);
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];
  for (const char of clean) {
    const index = BASE32_ALPHABET.indexOf(char);
    if (index < 0) continue;
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

/** Código TOTP de 6 dígitos para el contador dado (RFC 6238, SHA-1). */
export function totpAt(secret: string, counter: number): string {
  const key = base32Decode(secret);
  const buffer = Buffer.alloc(8);
  buffer.writeUInt32BE(Math.floor(counter / 2 ** 32), 0);
  buffer.writeUInt32BE(counter % 2 ** 32, 4);
  const digest = createHmac("sha1", key).update(buffer).digest();
  const offset = digest[digest.length - 1] & 0x0f;
  const binary =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff);
  return String(binary % 10 ** DIGITS).padStart(DIGITS, "0");
}

export function totpNow(secret: string, at: number = Date.now()): string {
  return totpAt(secret, Math.floor(at / 1000 / STEP_SECONDS));
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** Acepta el código del periodo actual y los de ±1 paso (30 s de tolerancia). */
export function verifyTotp(secret: string, token: string, at: number = Date.now()): boolean {
  const clean = token.replace(/\D/g, "");
  if (clean.length !== DIGITS) return false;
  const counter = Math.floor(at / 1000 / STEP_SECONDS);
  for (const drift of [-1, 0, 1]) {
    if (safeEqual(clean, totpAt(secret, counter + drift))) return true;
  }
  return false;
}

export function generateTotpSecret(bytes = 20): string {
  return base32Encode(randomBytes(bytes));
}

/** Secreto en grupos de 4 para poder escribirlo a mano sin equivocarse. */
export function formatSecretForDisplay(secret: string): string {
  return (normalizeBase32(secret).match(/.{1,4}/g) ?? []).join(" ");
}

export function otpauthUrl(params: { secret: string; account: string; issuer?: string }): string {
  const issuer = params.issuer ?? DEFAULT_ISSUER;
  const label = `${issuer}:${params.account}`;
  const query = new URLSearchParams({
    secret: normalizeBase32(params.secret),
    issuer,
    algorithm: "SHA1",
    digits: String(DIGITS),
    period: String(STEP_SECONDS),
  });
  return `otpauth://totp/${encodeURIComponent(label)}?${query.toString()}`;
}

export function generateBackupCodes(count = 8): string[] {
  return Array.from({ length: count }, () => {
    const raw = randomBytes(5).toString("hex").toUpperCase();
    return `${raw.slice(0, 5)}-${raw.slice(5, 10)}`;
  });
}

export function hashBackupCode(code: string): string {
  return createHash("sha256").update(code.toUpperCase().replace(/[^A-Z0-9]/g, "")).digest("hex");
}

export function parseBackupCodes(json: string | null): string[] {
  if (!json) return [];
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter((entry): entry is string => typeof entry === "string") : [];
  } catch {
    return [];
  }
}

/** Devuelve los hashes restantes si el código es válido; `null` si no. */
export function consumeBackupCode(json: string | null, code: string): string[] | null {
  const hashes = parseBackupCodes(json);
  const target = hashBackupCode(code);
  const index = hashes.indexOf(target);
  if (index < 0) return null;
  hashes.splice(index, 1);
  return hashes;
}
