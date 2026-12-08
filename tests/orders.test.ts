import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { createOrder, OrderError, STATUS_TRANSITIONS, updateOrderStatus } from "@/lib/services/orders";
import type { CheckoutInput } from "@/lib/validation";

const category = {
  slug: "test-streaming",
  name: "Streaming",
  tagline: "Pruebas",
  description: "Categoría de pruebas",
  accent: "#A020F0",
  art: "stream",
};

const baseOrder: CheckoutInput = {
  customerName: "Cliente Prueba",
  customerEmail: "cliente@example.com",
  customerPhone: "5512345678",
  paymentMethod: "transfer",
  notes: "",
  comboSlug: "",
  items: [{ slug: "test-netflix", quantity: 1 }],
};

async function seedCatalog() {
  await prisma.orderEvent.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.combo.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const cat = await prisma.category.create({ data: category });
  await prisma.product.create({
    data: {
      ...{
        slug: "test-netflix",
        name: "Netflix Test",
        tagline: "Streaming de prueba",
        description: "Producto de prueba para la suite de pedidos.",
        modality: "Activación en tu cuenta",
        duration: "30 días",
        conditions: "Condiciones de prueba para el producto.",
        price: 21900,
      },
      categoryId: cat.id,
      sortOrder: 1,
    },
  });
  await prisma.product.create({
    data: {
      slug: "test-spotify",
      name: "Spotify Test",
      tagline: "Música de prueba",
      description: "Producto de prueba para la suite de pedidos.",
      modality: "Activación en tu cuenta",
      duration: "30 días",
      conditions: "Condiciones de prueba para el producto.",
      price: 12900,
      categoryId: cat.id,
      sortOrder: 2,
    },
  });
  await prisma.product.create({
    data: {
      slug: "test-agotado",
      name: "Agotado Test",
      tagline: "Sin disponibilidad",
      description: "Producto de prueba sin disponibilidad.",
      modality: "Activación en tu cuenta",
      duration: "30 días",
      conditions: "Condiciones de prueba para el producto.",
      price: 9900,
      availability: "sold_out",
      categoryId: cat.id,
      sortOrder: 3,
    },
  });
  await prisma.combo.create({
    data: {
      slug: "test-duo",
      name: "Combo Test",
      tagline: "Dos servicios",
      description: "Combo de prueba con descuento real.",
      productSlugs: JSON.stringify(["test-netflix", "test-spotify"]),
      discountPercent: 12,
      active: true,
    },
  });
}

beforeAll(async () => {
  await seedCatalog();
});

beforeEach(async () => {
  await prisma.auditLog.deleteMany();
  await prisma.orderEvent.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("createOrder", () => {
  it("creates a pending order with a folio and snapshotted items", async () => {
    const order = await createOrder(baseOrder);

    expect(order.code).toMatch(/^NVX-[A-Z0-9]{8}$/);
    expect(order.status).toBe("pending");
    expect(order.subtotal).toBe(21900);
    expect(order.discount).toBe(0);
    expect(order.total).toBe(21900);
    expect(order.items).toHaveLength(1);
    expect(order.items[0]).toMatchObject({ slug: "test-netflix", unitPrice: 21900, quantity: 1 });

    const events = await prisma.orderEvent.findMany({ where: { orderId: order.id } });
    expect(events).toHaveLength(1);
    expect(events[0].status).toBe("pending");
  });

  it("guarda la clave de idempotencia para no duplicar el pedido", async () => {
    const key = `test-${Date.now()}`;
    const order = await createOrder(baseOrder, { idempotencyKey: key });
    const stored = await prisma.order.findUnique({ where: { idempotencyKey: key } });
    expect(stored?.id).toBe(order.id);
  });

  it("aplica el descuento del combo cuando el carrito tiene todos sus productos", async () => {
    const order = await createOrder({
      ...baseOrder,
      comboSlug: "test-duo",
      items: [
        { slug: "test-netflix", quantity: 1 },
        { slug: "test-spotify", quantity: 1 },
      ],
    });

    expect(order.subtotal).toBe(34800);
    expect(order.discount).toBe(4176);
    expect(order.total).toBe(30624);
    expect(order.comboSlug).toBe("test-duo");

    const events = await prisma.orderEvent.findMany({ where: { orderId: order.id } });
    expect(events[0].note).toContain("Combo Test");
  });

  it("ignores the combo when a product is missing from the cart", async () => {
    const order = await createOrder({ ...baseOrder, comboSlug: "test-duo" });
    expect(order.discount).toBe(0);
    expect(order.comboSlug).toBeNull();
  });

  it("multiplies the price by quantity", async () => {
    const order = await createOrder({
      ...baseOrder,
      items: [{ slug: "test-netflix", quantity: 3 }],
    });
    expect(order.subtotal).toBe(65700);
    expect(order.items[0].lineTotal).toBe(65700);
  });

  it("rejects products that do not exist", async () => {
    await expect(
      createOrder({ ...baseOrder, items: [{ slug: "no-existe", quantity: 1 }] }),
    ).rejects.toThrow(OrderError);
  });

  it("rejects sold-out products", async () => {
    await expect(
      createOrder({ ...baseOrder, items: [{ slug: "test-agotado", quantity: 1 }] }),
    ).rejects.toThrow(/no tiene disponibilidad/);
  });

  it("rejects inactive products", async () => {
    await prisma.product.update({ where: { slug: "test-spotify" }, data: { active: false } });
    await expect(
      createOrder({ ...baseOrder, items: [{ slug: "test-spotify", quantity: 1 }] }),
    ).rejects.toThrow(OrderError);
    await prisma.product.update({ where: { slug: "test-spotify" }, data: { active: true } });
  });
});

describe("order status flow", () => {
  it("only allows the transitions declared in STATUS_TRANSITIONS", async () => {
    const order = await createOrder(baseOrder);

    await expect(updateOrderStatus({ orderId: order.id, status: "delivered", actor: "test" })).rejects.toThrow(
      OrderError,
    );

    const paid = await updateOrderStatus({
      orderId: order.id,
      status: "awaiting_payment",
      actor: "test",
    });
    expect(paid.status).toBe("awaiting_payment");

    const events = await prisma.orderEvent.findMany({ where: { orderId: order.id } });
    expect(events.length).toBe(2);
  });

  it("keeps delivered and cancelled as terminal states", () => {
    expect(STATUS_TRANSITIONS.delivered).toEqual([]);
    expect(STATUS_TRANSITIONS.cancelled).toEqual([]);
  });

  it("lets a confirmed payment move a pending order straight to paid", async () => {
    const order = await createOrder(baseOrder);

    const paid = await updateOrderStatus({ orderId: order.id, status: "paid", actor: "webhook" });

    expect(paid.status).toBe("paid");
    const events = await prisma.orderEvent.findMany({ where: { orderId: order.id } });
    expect(events.map((event) => event.status)).toEqual(["pending", "paid"]);
  });

  it("rejects a payment for a cancelled order with a 422, not a crash", async () => {
    const order = await createOrder(baseOrder);
    await updateOrderStatus({ orderId: order.id, status: "cancelled", actor: "test" });

    await expect(
      updateOrderStatus({ orderId: order.id, status: "paid", actor: "webhook" }),
    ).rejects.toMatchObject({ status: 422 });
  });

  it("records the order.create audit entry inside the order transaction", async () => {
    const order = await createOrder(baseOrder);

    const audit = await prisma.auditLog.findFirst({
      where: { entityId: order.id, action: "order.create" },
    });

    expect(audit?.actor).toBe("cliente");
    expect(audit?.detail).toContain(order.code);
  });
});
