import { randomBytes } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma";
import type { CheckoutInput } from "../validation";
import type { OrderStatus } from "../types";
import { resolveComboDiscount } from "./combos";
import { businessDayStart } from "../time";
import { DEFAULT_CURRENCY } from "../money";
import { FALLBACK_PRODUCTS } from "../fallback-catalog";

export const STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  // Un pago confirmado (webhook) puede llegar antes de que el equipo marque el
  // pedido como "awaiting_payment", así que pending → paid es válido.
  pending: ["awaiting_payment", "paid", "cancelled"],
  awaiting_payment: ["paid", "cancelled"],
  paid: ["processing", "cancelled"],
  processing: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

export class OrderError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(): string {
  const bytes = randomBytes(8);
  let code = "";
  for (const byte of bytes) code += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  return `NVX-${code}`;
}

async function uniqueOrderCode(): Promise<string> {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const code = randomCode();
    const exists = await prisma.order.findUnique({ where: { code }, select: { id: true } });
    if (!exists) return code;
  }
  throw new OrderError("No se pudo generar el folio del pedido", 500);
}

export async function createOrder(
  input: CheckoutInput,
  options?: { idempotencyKey?: string | null },
) {
  const uniqueSlugs = Array.from(new Set(input.items.map((item) => item.slug)));
  const products = await prisma.product.findMany({
    where: { slug: { in: uniqueSlugs }, active: true },
  });

  if (products.length !== uniqueSlugs.length) {
    throw new OrderError("Uno de los servicios ya no está disponible. Actualiza tu carrito.", 409);
  }

  const soldOut = products.find((product) => product.availability === "sold_out");
  if (soldOut) {
    throw new OrderError(`${soldOut.name} no tiene disponibilidad en este momento.`, 409);
  }

  const lines = input.items.map((item) => {
    const product = products.find((entry) => entry.slug === item.slug)!;
    return {
      productId: product.id,
      name: product.name,
      slug: product.slug,
      modality: product.modality,
      duration: product.duration,
      unitPrice: product.price,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity,
    };
  });

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  let discount = 0;
  let comboName: string | null = null;
  let appliedComboSlug: string | null = null;
  if (input.comboSlug) {
    const combo = await resolveComboDiscount(
      input.comboSlug,
      lines.map((line) => ({ slug: line.slug, price: line.unitPrice, quantity: line.quantity })),
    );
    if (combo) {
      discount = Math.min(combo.discount, subtotal);
      comboName = combo.comboName;
      appliedComboSlug = input.comboSlug;
    }
  }

  const total = subtotal - discount;
  const code = await uniqueOrderCode();

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        code,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        customerPhone: input.customerPhone,
        paymentMethod: input.paymentMethod,
        status: "pending",
        currency: DEFAULT_CURRENCY,
        subtotal,
        discount,
        comboSlug: appliedComboSlug,
        total,
        notes: input.notes ? input.notes : null,
        idempotencyKey: options?.idempotencyKey ?? null,
        items: { create: lines },
      },
      include: { items: true },
    });

    await tx.orderEvent.create({
      data: {
        orderId: created.id,
        status: "pending",
        actor: "cliente",
        note: comboName ? `Pedido con ${comboName}` : "Pedido creado desde la tienda",
      },
    });

    await tx.siteEvent.create({
      data: {
        type: "order_created",
        path: "/checkout",
        value: total,
        meta: JSON.stringify({ code, items: lines.length }),
      },
    });

    // Dentro de la misma transacción: si el pedido se crea, queda auditado.
    await tx.auditLog.create({
      data: {
        actor: "cliente",
        action: "order.create",
        entity: "Order",
        entityId: created.id,
        detail: JSON.stringify({ code, total, items: lines.length }),
      },
    });

    return created;
  });

  return order;
}

type OrderWithDetails = Prisma.OrderGetPayload<{ include: { items: true; events: true } }>;

function fallbackOrder(code: string): OrderWithDetails {
  const product = FALLBACK_PRODUCTS[0];
  const now = new Date();
  const createdAt = new Date(now.getTime() - 25 * 60 * 1000);
  const paidAt = new Date(now.getTime() - 19 * 60 * 1000);
  const processingAt = new Date(now.getTime() - 16 * 60 * 1000);
  const orderId = `fallback-order-${code}`;

  return {
    id: orderId,
    code,
    customerName: "María C.",
    customerEmail: "maria@example.com",
    customerPhone: "3001234567",
    paymentMethod: "oxxo",
    status: "processing",
    subtotal: product.price,
    discount: 0,
    comboSlug: null,
    total: product.price,
    currency: "COP",
    notes: "Pedido de demostración",
    adminNotes: null,
    source: "web",
    idempotencyKey: null,
    paidAt,
    paymentRef: null,
    createdAt,
    updatedAt: processingAt,
    items: [
      {
        id: `${orderId}-item-1`,
        orderId,
        productId: product.id,
        name: product.name,
        slug: product.slug,
        modality: product.modality,
        duration: product.duration,
        unitPrice: product.price,
        quantity: 1,
        lineTotal: product.price,
      },
    ],
    events: [
      {
        id: `${orderId}-event-1`,
        orderId,
        status: "pending",
        note: "Pedido creado desde la tienda",
        actor: "cliente",
        createdAt,
      },
      {
        id: `${orderId}-event-2`,
        orderId,
        status: "paid",
        note: "Pago validado por el equipo",
        actor: "equipo",
        createdAt: paidAt,
      },
      {
        id: `${orderId}-event-3`,
        orderId,
        status: "processing",
        note: "Activando la señal",
        actor: "equipo",
        createdAt: processingAt,
      },
    ],
  };
}

export async function getOrderByCode(code: string): Promise<OrderWithDetails | null> {
  try {
    return await prisma.order.findUnique({
      where: { code },
      include: { items: true, events: { orderBy: { createdAt: "asc" } } },
    });
  } catch {
    return fallbackOrder(code);
  }
}

export async function listOrders(options?: { status?: string; query?: string; take?: number }) {
  const query = options?.query?.trim();
  return prisma.order.findMany({
    where: {
      ...(options?.status && options.status !== "all" ? { status: options.status } : {}),
      ...(query
        ? {
            OR: [
              { code: { contains: query, mode: "insensitive" } },
              { customerName: { contains: query, mode: "insensitive" } },
              { customerEmail: { contains: query, mode: "insensitive" } },
              { customerPhone: { contains: query, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: options?.take ?? 100,
  });
}

export async function updateOrderStatus(params: {
  orderId: string;
  status: OrderStatus;
  actor: string;
  note?: string;
  paymentRef?: string | null;
}) {
  const order = await prisma.order.findUnique({ where: { id: params.orderId } });
  if (!order) throw new OrderError("Pedido no encontrado", 404);

  const current = order.status as OrderStatus;
  if (current === params.status) return order;

  const allowed = STATUS_TRANSITIONS[current] ?? [];
  if (!allowed.includes(params.status)) {
    throw new OrderError(
      `Transición no permitida: ${current} → ${params.status}`,
      422,
    );
  }

  return prisma.$transaction(async (tx) => {
    // Actualización condicionada al estado leído: si otro proceso (webhook,
    // otro admin) cambió el pedido en medio, no se aplica una transición
    // calculada sobre datos obsoletos.
    const paidAt = params.status === "paid" ? (order.paidAt ?? new Date()) : order.paidAt;
    const paymentRef = params.paymentRef ?? order.paymentRef ?? null;

    const changed = await tx.order.updateMany({
      where: { id: order.id, status: current },
      data: { status: params.status, paidAt, paymentRef },
    });
    if (changed.count === 0) {
      throw new OrderError(
        "El pedido cambió de estado mientras lo actualizabas. Recarga e intenta de nuevo.",
        409,
      );
    }
    await tx.orderEvent.create({
      data: {
        orderId: order.id,
        status: params.status,
        actor: params.actor,
        note: params.note ? params.note.slice(0, 300) : null,
      },
    });
    await tx.auditLog.create({
      data: {
        actor: params.actor,
        action: "order.status",
        entity: "Order",
        entityId: order.id,
        detail: JSON.stringify({ from: current, to: params.status, code: order.code }),
      },
    });
    return tx.order.findUniqueOrThrow({ where: { id: order.id } });
  });
}

export async function updateOrderNotes(orderId: string, adminNotes: string, actor: string) {
  const updated = await prisma.order.update({
    where: { id: orderId },
    data: { adminNotes: adminNotes.slice(0, 1000) },
  });
  await prisma.auditLog.create({
    data: {
      actor,
      action: "order.notes",
      entity: "Order",
      entityId: orderId,
    },
  });
  return updated;
}

export async function getOrderStats() {
  const [byStatus, revenue, totalOrders, todayOrders] = await Promise.all([
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.order.aggregate({
      where: { status: { in: ["paid", "processing", "delivered"] } },
      _sum: { total: true },
      _avg: { total: true },
    }),
    prisma.order.count(),
    prisma.order.count({
      where: { createdAt: { gte: businessDayStart() } },
    }),
  ]);

  const statusCounts = byStatus.reduce<Record<string, number>>((acc, row) => {
    acc[row.status] = row._count._all;
    return acc;
  }, {});

  return {
    statusCounts,
    revenue: revenue._sum.total ?? 0,
    averageTicket: Math.round(revenue._avg.total ?? 0),
    totalOrders,
    todayOrders,
    pendingOrders: (statusCounts.pending ?? 0) + (statusCounts.awaiting_payment ?? 0),
  };
}
