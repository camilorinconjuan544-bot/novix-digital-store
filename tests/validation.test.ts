import { describe, expect, it } from "vitest";
import { comboSchema, checkoutSchema, loginSchema, productSchema } from "@/lib/validation";

const validCheckout = {
  customerName: "Cliente Prueba",
  customerEmail: "Cliente@Example.com",
  customerPhone: "55 1234 5678",
  paymentMethod: "transfer",
  notes: "",
  comboSlug: "",
  items: [{ slug: "netflix", quantity: 1 }],
};

describe("checkoutSchema", () => {
  it("accepts a valid order and normalizes the email", () => {
    const parsed = checkoutSchema.parse(validCheckout);
    expect(parsed.customerEmail).toBe("cliente@example.com");
  });

  it("strips spaces from the phone", () => {
    expect(checkoutSchema.parse(validCheckout).customerPhone).toBe("5512345678");
  });

  it("rejects short names", () => {
    const result = checkoutSchema.safeParse({ ...validCheckout, customerName: "Al" });
    expect(result.success).toBe(false);
  });

  it("rejects invalid emails", () => {
    const result = checkoutSchema.safeParse({ ...validCheckout, customerEmail: "no-es-correo" });
    expect(result.success).toBe(false);
  });

  it("rejects unknown payment methods", () => {
    const result = checkoutSchema.safeParse({ ...validCheckout, paymentMethod: "crypto" });
    expect(result.success).toBe(false);
  });

  it("rejects empty carts", () => {
    const result = checkoutSchema.safeParse({ ...validCheckout, items: [] });
    expect(result.success).toBe(false);
  });

  it("rejects quantities above the limit", () => {
    const result = checkoutSchema.safeParse({
      ...validCheckout,
      items: [{ slug: "netflix", quantity: 9 }],
    });
    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("normalizes the admin email", () => {
    const parsed = loginSchema.parse({ email: "ADMIN@NOVIX.STORE", password: "secreta" });
    expect(parsed.email).toBe("admin@novix.store");
  });

  it("requires a password", () => {
    expect(loginSchema.safeParse({ email: "admin@novix.store", password: "" }).success).toBe(false);
  });
});

describe("productSchema", () => {
  const base = {
    slug: "nuevo-servicio",
    name: "Nuevo servicio",
    categoryId: "cat_1",
    tagline: "Descripción corta",
    description: "Descripción suficientemente larga para pasar la validación.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions: "Condiciones de uso suficientemente largas para validar.",
    price: 19900,
    availability: "available",
    accent: "#A020F0",
    art: "stream",
  };

  it("accepts a valid product", () => {
    expect(productSchema.safeParse(base).success).toBe(true);
  });

  it("rejects invalid slugs", () => {
    expect(productSchema.safeParse({ ...base, slug: "Nuevo Servicio!" }).success).toBe(false);
  });

  it("rejects negative prices", () => {
    expect(productSchema.safeParse({ ...base, price: -100 }).success).toBe(false);
  });

  it("rejects malformed accent colors", () => {
    expect(productSchema.safeParse({ ...base, accent: "purple" }).success).toBe(false);
  });
});

describe("comboSchema", () => {
  const base = {
    slug: "combo-nuevo",
    name: "Combo nuevo",
    tagline: "Dos servicios juntos",
    description: "Descripción suficientemente larga para pasar la validación.",
    productSlugs: ["netflix", "spotify"],
    discountPercent: 10,
    startsAt: "",
    endsAt: "",
  };

  it("accepts a combo without dates", () => {
    expect(comboSchema.safeParse(base).success).toBe(true);
  });

  it("accepts an end date after the start date", () => {
    const result = comboSchema.safeParse({
      ...base,
      startsAt: "2026-01-01",
      endsAt: "2026-02-01",
    });
    expect(result.success).toBe(true);
  });

  it("rejects an end date before the start date", () => {
    const result = comboSchema.safeParse({
      ...base,
      startsAt: "2026-02-01",
      endsAt: "2026-01-01",
    });
    expect(result.success).toBe(false);
  });

  it("rejects unparseable dates", () => {
    const result = comboSchema.safeParse({ ...base, endsAt: "no-es-fecha" });
    expect(result.success).toBe(false);
  });

  it("requires at least two products", () => {
    expect(comboSchema.safeParse({ ...base, productSlugs: ["netflix"] }).success).toBe(false);
  });
});
