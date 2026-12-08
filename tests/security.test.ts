import { afterEach, describe, expect, it } from "vitest";
import { assertSameOrigin, clientIpFromHeaders } from "@/lib/http";
import { maskEmail, maskPhone } from "@/lib/mask";
import { rateLimit, resetRateLimits } from "@/lib/rate-limit";

afterEach(() => {
  resetRateLimits();
});

describe("clientIpFromHeaders", () => {
  it("prefers the proxy-provided x-real-ip", () => {
    const headers = new Headers({
      "x-real-ip": "203.0.113.9",
      "x-forwarded-for": "1.1.1.1, 203.0.113.9",
    });
    expect(clientIpFromHeaders(headers)).toBe("203.0.113.9");
  });

  it("uses the last forwarded hop, which the client cannot forge", () => {
    const headers = new Headers({
      "x-forwarded-for": "6.6.6.6, 203.0.113.9",
    });
    expect(clientIpFromHeaders(headers)).toBe("203.0.113.9");
  });

  it("falls back to unknown without proxy headers", () => {
    expect(clientIpFromHeaders(new Headers())).toBe("unknown");
  });
});

describe("assertSameOrigin", () => {
  const request = (headers: Record<string, string>) =>
    new Request("https://novix.store/api/orders", { method: "POST", headers });

  it("accepts server-to-server calls without Origin", () => {
    expect(assertSameOrigin(request({ host: "novix.store" }))).toBe(true);
  });

  it("accepts a same-host Origin", () => {
    expect(assertSameOrigin(request({ host: "novix.store", origin: "https://novix.store" }))).toBe(true);
  });

  it("rejects a foreign Origin", () => {
    expect(assertSameOrigin(request({ host: "novix.store", origin: "https://evil.example" }))).toBe(
      false,
    );
  });

  it("rejects a malformed Origin", () => {
    expect(assertSameOrigin(request({ host: "novix.store", origin: "not-a-url" }))).toBe(false);
  });
});

describe("rateLimit", () => {
  it("allows up to the limit and then blocks", async () => {
    for (let i = 0; i < 3; i += 1) {
      const attempt = await rateLimit("test-key", 3, 60_000);
      expect(attempt.ok).toBe(true);
    }
    const blocked = await rateLimit("test-key", 3, 60_000);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("keeps counters independent per key", async () => {
    await rateLimit("a", 1, 60_000);
    const blocked = await rateLimit("a", 1, 60_000);
    const other = await rateLimit("b", 1, 60_000);
    expect(blocked.ok).toBe(false);
    expect(other.ok).toBe(true);
  });
});

describe("maskEmail", () => {
  it("keeps the domain and two characters of the local part", () => {
    expect(maskEmail("cliente@example.com")).toBe("cl•••••@example.com");
  });

  it("never returns the full address", () => {
    expect(maskEmail("a@b.com")).not.toContain("a@b.com");
  });
});

describe("maskPhone", () => {
  it("keeps only the last four digits", () => {
    expect(maskPhone("55 1234 5678")).toBe("••••••5678");
  });

  it("handles short values", () => {
    expect(maskPhone("12")).toBe("••••");
  });
});
