import { NextResponse } from "next/server";
import { rollupAnalytics } from "@/lib/services/analytics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lo llama el cron de Vercel con `Authorization: Bearer $CRON_SECRET`. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Cron no configurado" }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "No autorizado" }, { status: 401 });
  }

  const startedAt = Date.now();
  const result = await rollupAnalytics();
  return NextResponse.json({ ok: true, ...result, durationMs: Date.now() - startedAt });
}
