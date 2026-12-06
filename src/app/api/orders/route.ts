import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validation";
import { createOrder, OrderError } from "@/lib/services/orders";
import { assertSameOrigin, clientIp, jsonError, jsonOk } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { PAYMENT_METHOD_MAP } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) return jsonError("Origen no permitido", 403);

  const ip = clientIp(request);
  const limit = rateLimit(`orders:${ip}`, 8, 10 * 60 * 1000);
  if (!limit.ok) {
    return jsonError("Demasiados intentos. Intenta de nuevo en unos minutos.", 429, {
      retryAfter: limit.retryAfterSeconds,
    });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Solicitud inválida", 400);
  }

  const parsed = checkoutSchema.safeParse(payload);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return jsonError(first?.message ?? "Revisa los datos del pedido", 422, {
      field: first?.path?.[0] ?? null,
    });
  }

  try {
    const order = await createOrder(parsed.data);
    const method = PAYMENT_METHOD_MAP[parsed.data.paymentMethod];

    await prisma.auditLog.create({
      data: {
        actor: "cliente",
        action: "order.create",
        entity: "Order",
        entityId: order.id,
        detail: JSON.stringify({ code: order.code, total: order.total, items: order.items.length }),
      },
    });

    return jsonOk(
      {
        order: {
          code: order.code,
          total: order.total,
          subtotal: order.subtotal,
          discount: order.discount,
          status: order.status,
          paymentMethod: order.paymentMethod,
          paymentLabel: method?.label ?? order.paymentMethod,
        },
      },
      201,
    );
  } catch (error) {
    if (error instanceof OrderError) return jsonError(error.message, error.status);
    console.error("order create failed", error);
    return jsonError("No pudimos generar el pedido. Intenta de nuevo.", 500);
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Método no permitido" }, { status: 405 });
}
