import type { Instrumentation } from "next";

/**
 * Log estructurado de errores de servidor. Con `SENTRY_DSN` configurado basta
 * agregar el SDK; mientras tanto, Vercel captura este JSON en sus logs.
 */
export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  const normalized = error instanceof Error ? error : new Error(String(error));
  console.error(
    JSON.stringify({
      level: "error",
      event: "request_error",
      message: normalized.message,
      stack: normalized.stack?.split("\n").slice(0, 6).join(" | "),
      path: request.path,
      method: request.method,
      routerKind: context.routerKind,
      routePath: context.routePath,
      routeType: context.routeType,
      digest: typeof error === "object" && error && "digest" in error ? String(error.digest) : undefined,
      timestamp: new Date().toISOString(),
    }),
  );
};
