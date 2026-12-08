import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "novix_session";

/**
 * CSP sin nonce: Next inyecta scripts inline para el payload RSC, así que la
 * política se envía en modo reporte hasta validarla con tráfico real. Con
 * `CSP_ENFORCE=1` pasa a bloquear.
 */
function contentSecurityPolicy(): string {
  const isDev = process.env.NODE_ENV !== "production";
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "connect-src 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

/** Rutas del área admin que se abren sin sesión: acceso y recuperación. */
const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/admin/recuperar"]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isAdminPath(pathname) && !PUBLIC_ADMIN_PATHS.has(pathname)) {
    const session = request.cookies.get(SESSION_COOKIE)?.value;
    if (!session) {
      const url = request.nextUrl.clone();
      const target = `${pathname}${request.nextUrl.search}`;
      url.pathname = "/admin/login";
      url.search = "";
      // Solo se recuerda la ruta en navegaciones GET; el destino lo valida el
      // servidor con `safeNextPath` antes de redirigir.
      if (request.method === "GET" && target !== "/admin") url.searchParams.set("next", target);
      return NextResponse.redirect(url);
    }
  }

  // Las cabeceras de seguridad (X-Frame-Options, Referrer-Policy, etc.) viven en
  // next.config.ts; duplicarlas aquí las sobrescribía con valores más laxos.
  const response = NextResponse.next();
  response.headers.set(
    process.env.CSP_ENFORCE === "1"
      ? "Content-Security-Policy"
      : "Content-Security-Policy-Report-Only",
    contentSecurityPolicy(),
  );
  if (isAdminPath(pathname) || pathname.startsWith("/api")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|fonts/|brand/).*)"],
};
