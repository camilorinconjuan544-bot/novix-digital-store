import { describe, expect, it } from "vitest";
import { WHATSAPP_DISPLAY, buildWhatsAppMessage, whatsappLink } from "@/lib/whatsapp";

const product = {
  name: "Netflix",
  slug: "netflix",
  price: 21900,
  modality: "Activación en tu cuenta",
  duration: "30 días",
  quantity: 2,
};

describe("buildWhatsAppMessage", () => {
  it("includes product, modality, price and reference", () => {
    const message = buildWhatsAppMessage("product", { product });
    expect(message).toContain("Netflix");
    expect(message).toContain("Activación en tu cuenta");
    expect(message).toContain("30 días");
    expect(message).toMatch(/219/);
    expect(message).toContain("Ref: netflix");
  });

  it("includes the order code on payment templates", () => {
    const message = buildWhatsAppMessage("payment", { orderCode: "NVX-ABC123" });
    expect(message).toContain("NVX-ABC123");
  });

  it("falls back to a generic support message without an order", () => {
    expect(buildWhatsAppMessage("support")).toContain("una compra");
  });
});

describe("whatsappLink", () => {
  it("encodes the message for wa.me", () => {
    const link = whatsappLink("product", { product });
    expect(link.startsWith("https://wa.me/")).toBe(true);
    expect(link).toContain("text=");
    expect(link).not.toContain(" ");
  });

  it("apunta al número de Colombia", () => {
    expect(whatsappLink("support")).toContain("https://wa.me/573223193844");
  });
});

describe("WHATSAPP_DISPLAY", () => {
  it("formatea el celular colombiano como +57 XXX XXX XXXX", () => {
    expect(WHATSAPP_DISPLAY).toBe("+57 322 319 3844");
  });
});

describe("whatsappLink encoding", () => {
  it("round-trips accents and the Ø glyph", () => {
    const link = whatsappLink("tracking", { orderCode: "NVX-Ø123" });
    const text = decodeURIComponent(link.split("text=")[1]);
    expect(text).toContain("NØVIX");
    expect(text).toContain("NVX-Ø123");
  });
});
