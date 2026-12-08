import { NextResponse } from "next/server";
import { eventSchema } from "@/lib/validation";
import { recordEvent } from "@/lib/services/analytics";
import { assertSameOrigin, clientIp } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) return new NextResponse(null, { status: 403 });

  const limit = await rateLimit(`events:${clientIp(request)}`, 60, 60 * 1000);
  if (!limit.ok) return new NextResponse(null, { status: 429 });

  try {
    const payload = await request.json();
    const parsed = eventSchema.safeParse(payload);
    if (!parsed.success) return new NextResponse(null, { status: 204 });

    await recordEvent({
      type: parsed.data.event,
      path: parsed.data.path ?? null,
      productSlug: parsed.data.productSlug ?? null,
      value: parsed.data.value ?? null,
      meta: parsed.data.source ? JSON.stringify({ source: parsed.data.source }) : null,
    });
  } catch {
    // La analítica nunca debe afectar la experiencia del cliente.
  }

  return new NextResponse(null, { status: 204 });
}
