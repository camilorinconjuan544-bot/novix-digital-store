import { describe, expect, it } from "vitest";
import {
  generateRecoveryCodes,
  hashRecoveryCode,
  matchRecoveryCode,
  normalizeRecoveryCode,
} from "@/lib/recovery";

describe("códigos de recuperación", () => {
  it("genera 8 códigos distintos por defecto", () => {
    const codes = generateRecoveryCodes();
    expect(codes).toHaveLength(8);
    expect(new Set(codes).size).toBe(8);
  });

  it("usa el formato XXXX-XXXX-XXXX-XXXX", () => {
    for (const code of generateRecoveryCodes(20)) {
      expect(code).toMatch(/^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/);
    }
  });

  it("ignora guiones, espacios y mayúsculas al comparar", () => {
    expect(normalizeRecoveryCode(" ab12-cd34 ")).toBe("AB12CD34");
    const stored = hashRecoveryCode("AB12-CD34-EF56-7890");
    expect(matchRecoveryCode([stored], "ab12 cd34 ef56 7890")).toBe(stored);
  });

  it("rechaza un código que no está en la lista", () => {
    const stored = hashRecoveryCode(generateRecoveryCodes(1)[0]);
    expect(matchRecoveryCode([stored], "0000-0000-0000-0000")).toBeNull();
    expect(matchRecoveryCode([], "0000-0000-0000-0000")).toBeNull();
    expect(matchRecoveryCode([stored], "   ")).toBeNull();
  });

  it("no guarda el código en claro", () => {
    const [code] = generateRecoveryCodes(1);
    expect(hashRecoveryCode(code)).toMatch(/^[0-9a-f]{64}$/);
    expect(hashRecoveryCode(code)).not.toContain(code.replace(/-/g, ""));
  });
});
