import { NextResponse } from "next/server";

type HeaderReader = { get(name: string): string | null };

export function jsonError(message: string, status = 400, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: false, error: message, ...extra }, { status });
}

export function jsonOk(data: Record<string, unknown> = {}, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status });
}

/**
 * Defensa CSRF para mutaciones: el navegador envía Origin en fetch same-origin,
 * mientras que un formulario cross-site no puede falsificarlo.
 */
export function assertSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // peticiones server-to-server sin Origin (webhooks con firma)
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * IP del cliente para rate limiting.
 *
 * `x-real-ip` lo fija el proxy de confianza (Vercel, Nginx). Si no está, se usa
 * el ÚLTIMO salto de `x-forwarded-for`: es el que añade el proxy más cercano y
 * no puede ser falsificado por el cliente, a diferencia del primero.
 */
export function clientIpFromHeaders(headerStore: HeaderReader): string {
  const realIp = headerStore.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = headerStore.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);
    const lastHop = hops[hops.length - 1];
    if (lastHop) return lastHop;
  }
  return "unknown";
}

export function clientIp(request: Request): string {
  return clientIpFromHeaders(request.headers);
}

/** Limpia texto libre: sin caracteres de control, sin espacios repetidos. */
export function sanitizeText(value: string, maxLength = 500): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}
