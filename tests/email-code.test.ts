import { describe, expect, it } from "vitest";
import {
  EMAIL_CODE_MAX_ATTEMPTS,
  EMAIL_CODE_TTL_MINUTES,
  emailCodeExpiry,
  emailCodeIsUsable,
  emailCodeMatches,
  generateEmailCode,
  hashEmailCode,
  normalizeEmailCode,
} from "@/lib/email-code";

describe("códigos enviados por correo", () => {
  it("genera seis dígitos, incluidos los que empiezan con cero", () => {
    const codes = Array.from({ length: 200 }, generateEmailCode);
    for (const code of codes) expect(code).toMatch(/^\d{6}$/);
    expect(new Set(codes).size).toBeGreaterThan(150);
  });

  it("acepta el código con espacios o guiones", () => {
    expect(normalizeEmailCode(" 12 34-56 ")).toBe("123456");
    expect(normalizeEmailCode("12a34b56")).toBe("123456");
    expect(normalizeEmailCode("1234567")).toBe("123456");
  });

  it("liga el hash al registro: el mismo código en otra cuenta no coincide", () => {
    const code = "123456";
    const first = hashEmailCode("admin-a", code);
    expect(hashEmailCode("admin-a", code)).toBe(first);
    expect(hashEmailCode("admin-b", code)).not.toBe(first);
    expect(first).toMatch(/^[0-9a-f]{64}$/);
    expect(first).not.toContain(code);
  });

  it("compara solo códigos completos", () => {
    const id = "rec-1";
    const stored = hashEmailCode(id, "009876");
    expect(emailCodeMatches(id, stored, "00 98 76")).toBe(true);
    expect(emailCodeMatches(id, stored, "0098")).toBe(false);
    expect(emailCodeMatches(id, stored, "009877")).toBe(false);
  });

  it("vence a los diez minutos", () => {
    const from = new Date("2026-01-01T00:00:00.000Z");
    expect(emailCodeExpiry(from).getTime() - from.getTime()).toBe(EMAIL_CODE_TTL_MINUTES * 60 * 1000);
  });

  it("un código usado, vencido o con demasiados intentos no sirve", () => {
    const now = new Date("2026-01-01T00:10:00.000Z");
    const valid = { usedAt: null, expiresAt: new Date("2026-01-01T00:11:00.000Z"), attempts: 0 };
    expect(emailCodeIsUsable(valid, now)).toBe(true);
    expect(emailCodeIsUsable({ ...valid, usedAt: now }, now)).toBe(false);
    expect(emailCodeIsUsable({ ...valid, expiresAt: now }, now)).toBe(false);
    expect(emailCodeIsUsable({ ...valid, attempts: EMAIL_CODE_MAX_ATTEMPTS }, now)).toBe(false);
  });
});
