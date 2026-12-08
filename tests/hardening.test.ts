import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { businessDayKey, businessDayKeys, businessDayStart, businessDaysAgo } from "@/lib/time";
import {
  consumeBackupCode,
  generateBackupCodes,
  generateTotpSecret,
  hashBackupCode,
  normalizeBase32,
  otpauthUrl,
  totpNow,
  verifyTotp,
} from "@/lib/totp";
import { rollupAnalytics } from "@/lib/services/analytics";

describe("zona horaria de negocio", () => {
  it("etiqueta el día con el calendario de Ciudad de México, no con UTC", () => {
    // 04:00 UTC del 1 de marzo son las 22:00 del 28 de febrero en CDMX.
    expect(businessDayKey(new Date("2026-03-01T04:00:00Z"))).toBe("2026-02-28");
    expect(businessDayKey(new Date("2026-03-01T07:00:00Z"))).toBe("2026-03-01");
  });

  it("calcula el inicio del día de negocio como un instante UTC", () => {
    expect(businessDayStart(new Date("2026-03-01T12:00:00Z")).toISOString()).toBe(
      "2026-03-01T06:00:00.000Z",
    );
  });

  it("genera la serie de días en orden ascendente terminando hoy", () => {
    const keys = businessDayKeys(3, new Date("2026-03-01T12:00:00Z"));
    expect(keys).toEqual(["2026-02-27", "2026-02-28", "2026-03-01"]);
  });

  it("retrocede 14 días completos", () => {
    const start = businessDaysAgo(13, new Date("2026-03-01T12:00:00Z"));
    expect(start.toISOString()).toBe("2026-02-16T06:00:00.000Z");
  });
});

describe("TOTP", () => {
  // Vectores de la RFC 6238 con la clave ASCII "12345678901234567890".
  const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";

  it("acepta los vectores oficiales (6 dígitos)", () => {
    expect(totpNow(secret, 59_000)).toBe("287082");
    expect(totpNow(secret, 1_111_111_109_000)).toBe("081804");
    expect(totpNow(secret, 1_111_111_111_000)).toBe("050471");
    expect(totpNow(secret, 1_234_567_890_000)).toBe("005924");
  });

  it("tolera un paso de desfase del reloj", () => {
    const code = totpNow(secret, 60_000);
    expect(verifyTotp(secret, code, 60_000)).toBe(true);
    expect(verifyTotp(secret, code, 90_000)).toBe(true);
    expect(verifyTotp(secret, code, 150_000)).toBe(false);
    expect(verifyTotp(secret, "000000", 60_000)).toBe(false);
  });

  it("normaliza el secreto que escribe el usuario", () => {
    expect(normalizeBase32("gezd gnbv-gy3t qojq")).toBe("GEZDGNBVGY3TQOJQ");
  });

  it("construye una URL otpauth válida", () => {
    const url = otpauthUrl({ secret: "JBSWY3DPEHPK3PXP", account: "admin@novix.store" });
    expect(url.startsWith("otpauth://totp/")).toBe(true);
    expect(url).toContain("secret=JBSWY3DPEHPK3PXP");
    expect(url).toContain("period=30");
    expect(url).toContain("digits=6");
  });

  it("genera secretos distintos y de longitud suficiente", () => {
    const a = generateTotpSecret();
    const b = generateTotpSecret();
    expect(a).not.toBe(b);
    expect(normalizeBase32(a).length).toBeGreaterThanOrEqual(32);
  });

  it("consume cada código de respaldo una sola vez", () => {
    const codes = generateBackupCodes(3);
    const stored = JSON.stringify(codes.map(hashBackupCode));

    const afterFirst = consumeBackupCode(stored, codes[0]);
    expect(afterFirst).toHaveLength(2);
    expect(consumeBackupCode(stored, codes[0].toLowerCase())).toHaveLength(2);

    const afterSecond = consumeBackupCode(JSON.stringify(afterFirst), codes[0]);
    expect(afterSecond).toBeNull();
    expect(consumeBackupCode(stored, "AAAAA-BBBBB")).toBeNull();
  });
});

describe("rollupAnalytics", () => {
  const TWO_DAYS_AGO = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);

  beforeAll(async () => {
    await prisma.analyticsDaily.deleteMany();
    await prisma.siteEvent.deleteMany();
    await prisma.siteEvent.createMany({
      data: [
        { type: "page_view", path: "/", createdAt: TWO_DAYS_AGO },
        { type: "page_view", path: "/catalogo", createdAt: TWO_DAYS_AGO },
        { type: "product_view", path: "/producto/x", productSlug: "x", createdAt: TWO_DAYS_AGO },
        { type: "page_view", path: "/", createdAt: new Date() },
      ],
    });
  });

  afterAll(async () => {
    await prisma.analyticsDaily.deleteMany();
    await prisma.siteEvent.deleteMany();
  });

  it("consolida los días cerrados y deja fuera el día en curso", async () => {
    const result = await rollupAnalytics(7);
    expect(result.days).toBeGreaterThanOrEqual(1);

    const day = await prisma.analyticsDaily.findUnique({
      where: { day: businessDayKey(TWO_DAYS_AGO) },
    });
    expect(day?.pageViews).toBe(2);
    expect(day?.productViews).toBe(1);

    const today = await prisma.analyticsDaily.findUnique({ where: { day: businessDayKey() } });
    expect(today).toBeNull();
  });

  it("es idempotente: correrlo dos veces no duplica", async () => {
    await rollupAnalytics(7);
    const day = await prisma.analyticsDaily.findUnique({
      where: { day: businessDayKey(TWO_DAYS_AGO) },
    });
    expect(day?.pageViews).toBe(2);
  });

  it("purga los eventos fuera de la ventana de retención", async () => {
    await prisma.siteEvent.create({
      data: { type: "page_view", path: "/viejo", createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000) },
    });
    const result = await rollupAnalytics(7);
    expect(result.deletedEvents).toBe(1);
  });
});
