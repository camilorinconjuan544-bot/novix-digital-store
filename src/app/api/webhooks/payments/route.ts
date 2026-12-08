import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { updateOrderStatus, OrderError } from "@/lib/services/orders";

export const runtime = "nodejs";

function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const provided = header.replace(/^sha256=/, "").trim();
  if (provided.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(provided, "hex"), Buffer.from(expected, "hex"));
}

export async function POST(request: Request) {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "Webhook no configurado" },
      { status: 503 },
    );
  }

  const rawBody = await request.text();
  const signature =
    request.headers.get("x-signature-256") ??
    request.headers.get("stripe-signature") ??
    request.headers.get("x-signature");

  if (!verifySignature(rawBody, signature, secret)) {
    return NextResponse.json({ ok: false, error: "Firma inválida" }, { status: 401 });
  }

  let event: { type?: string; data?: { orderCode?: string; amount?: number; providerRef?: string } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  const orderCode = event.data?.orderCode;
  if (!orderCode) {
    return NextResponse.json({ ok: false, error: "orderCode requerido" }, { status: 422 });
  }

  const order = await prisma.order.findUnique({ where: { code: orderCode } });
  if (!order) {
    return NextResponse.json({ ok: false, error: "Pedido no encontrado" }, { status: 404 });
  }

  if (event.type === "payment.succeeded") {
    if (typeof event.data?.amount === "number" && event.data.amount !== order.total) {
      await prisma.auditLog.create({
        data: {
          actor: "webhook",
          action: "payment.amount_mismatch",
          entity: "Order",
          entityId: order.id,
          detail: JSON.stringify({ expected: order.total, received: event.data.amount }),
        },
      });
      return NextResponse.json({ ok: false, error: "Monto no coincide" }, { status: 409 });
    }

    try {
      await updateOrderStatus({
        orderId: order.id,
        status: "paid",
        actor: "webhook",
        note: event.data?.providerRef ? `Referencia ${event.data.providerRef}` : "Pago confirmado por webhook",
      });
    } catch (error) {
      if (error instanceof OrderError) {
        await prisma.auditLog.create({
          data: {
            actor: "webhook",
            action: "payment.transition_rejected",
            entity: "Order",
            entityId: order.id,
            detail: JSON.stringify({ from: order.status, to: "paid", code: order.code }),
          },
        });
        return NextResponse.json({ ok: false, error: error.message }, { status: error.status });
      }
      throw error;
    }
    return NextResponse.json({ ok: true });
  }

  if (event.type === "payment.failed") {
    await prisma.auditLog.create({
      data: {
        actor: "webhook",
        action: "payment.failed",
        entity: "Order",
        entityId: order.id,
        detail: JSON.stringify({ providerRef: event.data?.providerRef ?? null }),
      },
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: true, ignored: true });
}
