import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "novix_session";

function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isAdminPath(pathname) && pathname !== "/admin/login") {
    const session = request.cookies.get(SESSION_COOKIE)?.value;
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  // Las cabeceras de seguridad (X-Frame-Options, Referrer-Policy, etc.) viven en
  // next.config.ts; duplicarlas aquí las sobrescribía con valores más laxos.
  const response = NextResponse.next();
  if (isAdminPath(pathname) || pathname.startsWith("/api")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|fonts/|brand/).*)"],
};
