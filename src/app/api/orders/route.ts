import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { checkoutSchema } from "@/lib/validation";
import { createOrder, OrderError } from "@/lib/services/orders";
import { assertSameOrigin, clientIp, jsonError, jsonOk } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { PAYMENT_METHOD_MAP } from "@/lib/constants";
import type { PaymentMethod } from "@/lib/types";

const IDEMPOTENCY_HEADER = "idempotency-key";

/** Clave que envía el navegador para que un reintento no duplique el pedido. */
function readIdempotencyKey(request: Request): string | null {
  const raw = request.headers.get(IDEMPOTENCY_HEADER)?.trim();
  if (!raw || raw.length < 8 || raw.length > 100) return null;
  return /^[A-Za-z0-9_-]+$/.test(raw) ? raw : null;
}

async function replayOrder(idempotencyKey: string) {
  const existing = await prisma.order.findUnique({
    where: { idempotencyKey },
    include: { items: true },
  });
  if (!existing) return null;
  const method = PAYMENT_METHOD_MAP[existing.paymentMethod as PaymentMethod];
  return jsonOk(
    {
      order: {
        code: existing.code,
        total: existing.total,
        subtotal: existing.subtotal,
        discount: existing.discount,
        status: existing.status,
        paymentMethod: existing.paymentMethod,
        paymentLabel: method?.label ?? existing.paymentMethod,
      },
      replayed: true,
    },
    200,
  );
}

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) return jsonError("Origen no permitido", 403);

  const ip = clientIp(request);
  const limit = await rateLimit(`orders:${ip}`, 8, 10 * 60 * 1000);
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

  const idempotencyKey = readIdempotencyKey(request);
  if (idempotencyKey) {
    const replayed = await replayOrder(idempotencyKey);
    if (replayed) return replayed;
  }

  try {
    const order = await createOrder(parsed.data, { idempotencyKey });
    const method = PAYMENT_METHOD_MAP[parsed.data.paymentMethod];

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
    // Dos peticiones simultáneas con la misma clave: la segunda choca contra el
    // índice único y devuelve el pedido que sí se creó.
    if (idempotencyKey && error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const replayed = await replayOrder(idempotencyKey);
      if (replayed) return replayed;
    }
    if (error instanceof OrderError) return jsonError(error.message, error.status);
    console.error("order create failed", error);
    return jsonError("No pudimos generar el pedido. Intenta de nuevo.", 500);
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Método no permitido" }, { status: 405 });
}
