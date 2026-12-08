import { describe, expect, it } from "vitest";
import { safeNextPath } from "@/lib/http";
import { describeUserAgent } from "@/lib/device";
import {
  createLoginChallenge,
  parseLoginChallenge,
  verifyLoginChallenge,
} from "@/lib/login-challenge";

describe("destino tras iniciar sesión", () => {
  it("acepta rutas internas con parámetros", () => {
    expect(safeNextPath("/admin/pedidos?estado=pagado")).toBe("/admin/pedidos?estado=pagado");
    expect(safeNextPath("/admin/productos/nuevo")).toBe("/admin/productos/nuevo");
  });

  it("descarta salidas del dominio", () => {
    expect(safeNextPath("https://evil.example")).toBeNull();
    expect(safeNextPath("//evil.example/admin")).toBeNull();
    expect(safeNextPath("/\\evil.example")).toBeNull();
    expect(safeNextPath("/admin\r\nSet-Cookie: x=1")).toBeNull();
  });

  it("ignora valores vacíos, no textuales o el propio login", () => {
    expect(safeNextPath("")).toBeNull();
    expect(safeNextPath(null)).toBeNull();
    expect(safeNextPath(undefined)).toBeNull();
    expect(safeNextPath("/admin/login?next=/admin")).toBeNull();
    expect(safeNextPath("/admin")).toBe("/admin");
  });
});

describe("etiqueta del dispositivo en la lista de sesiones", () => {
  it("combina navegador y sistema", () => {
    const chromeWindows =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
    expect(describeUserAgent(chromeWindows)).toBe("Chrome en Windows");

    const safariIphone =
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
    expect(describeUserAgent(safariIphone)).toBe("Safari en iPhone");

    const edgeMac =
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0";
    expect(describeUserAgent(edgeMac)).toBe("Edge en macOS");
  });

  it("no falla sin User-Agent", () => {
    expect(describeUserAgent(null)).toBe("Dispositivo desconocido");
    expect(describeUserAgent("curl/8.0")).toBe("Navegador en sistema desconocido");
  });
});

describe("reto firmado entre la contraseña y el 2FA", () => {
  const key = "$2b$12$hashdeprueba";

  it("acepta un reto propio mientras no expire", () => {
    const token = createLoginChallenge("admin-1", key, 1_000);
    expect(verifyLoginChallenge(token, key, 1_001)).toBe("admin-1");
    expect(parseLoginChallenge(token)?.adminId).toBe("admin-1");
  });

  it("rechaza el reto si cambia la contraseña", () => {
    const token = createLoginChallenge("admin-1", key, 1_000);
    expect(verifyLoginChallenge(token, "$2b$12$otrohash", 1_001)).toBeNull();
  });

  it("rechaza retos vencidos, alterados o mal formados", () => {
    const token = createLoginChallenge("admin-1", key, 1_000);
    expect(verifyLoginChallenge(token, key, 1_000 + 6 * 60 * 1000)).toBeNull();

    const [adminId, expires, mac] = token.split(".");
    expect(verifyLoginChallenge(`${adminId}.${expires}.${mac.slice(0, -2)}AA`, key, 1_001)).toBeNull();
    expect(verifyLoginChallenge(`otro-admin.${expires}.${mac}`, key, 1_001)).toBeNull();
    expect(verifyLoginChallenge("basura", key, 1_001)).toBeNull();
    expect(verifyLoginChallenge("", key, 1_001)).toBeNull();
  });
});
