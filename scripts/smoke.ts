/**
 * Smoke test de rutas públicas y protegidas.
 * Uso: npm run smoke   (con el servidor levantado)
 *      BASE_URL=https://mi-dominio.com npm run smoke
 */
const BASE_URL = (process.env.BASE_URL || "http://localhost:12000").replace(/\/$/, "");

type Check = { path: string; expect: number | number[]; follow?: boolean; label?: string };

const publicRoutes: Check[] = [
  { path: "/", expect: 200 },
  { path: "/catalogo", expect: 200 },
  { path: "/streaming", expect: 200 },
  { path: "/musica", expect: 200 },
  { path: "/anime", expect: 200 },
  { path: "/digital", expect: 200 },
  { path: "/combos", expect: 200 },
  { path: "/faq", expect: 200 },
  { path: "/contacto", expect: 200 },
  { path: "/terminos", expect: 200 },
  { path: "/privacidad", expect: 200 },
  { path: "/checkout", expect: 200 },
  { path: "/producto/netflix", expect: 200 },
  { path: "/producto/no-existe", expect: 404 },
  { path: "/pedido/NVX-NOEXISTE", expect: 404 },
  { path: "/ruta-inexistente", expect: 404 },
  { path: "/sitemap.xml", expect: 200 },
  { path: "/robots.txt", expect: 200 },
  { path: "/api/og?title=N%C3%98VIX", expect: 200, label: "imagen Open Graph" },
];

const protectedRoutes: Check[] = [
  { path: "/admin", expect: [307, 308], follow: false, label: "redirige al login" },
  { path: "/admin/productos", expect: [307, 308], follow: false },
  { path: "/admin/login", expect: 200 },
];

const apiChecks: Check[] = [
  { path: "/api/orders", expect: 405, label: "GET no permitido" },
  { path: "/api/webhooks/payments", expect: [400, 401, 405], label: "rechaza webhooks sin firma" },
];

async function run(checks: Check[]) {
  const results: { path: string; status: number; ok: boolean; ms: number }[] = [];

  for (const check of checks) {
    const started = Date.now();
    let status = 0;
    try {
      const response = await fetch(`${BASE_URL}${check.path}`, {
        redirect: check.follow === false ? "manual" : "follow",
      });
      status = response.status;
    } catch {
      status = 0;
    }
    const expected = Array.isArray(check.expect) ? check.expect : [check.expect];
    results.push({ path: check.path, status, ok: expected.includes(status), ms: Date.now() - started });
  }

  return results;
}

async function main() {
  console.log(`\nNØVIX smoke test → ${BASE_URL}\n`);

  const results = [
    ...(await run(publicRoutes)),
    ...(await run(protectedRoutes)),
    ...(await run(apiChecks)),
  ];

  for (const result of results) {
    const mark = result.ok ? "OK  " : "FAIL";
    console.log(`${mark} ${String(result.status).padEnd(4)} ${result.path}  (${result.ms} ms)`);
  }

  const failed = results.filter((result) => !result.ok);
  console.log(`\n${results.length - failed.length}/${results.length} comprobaciones correctas\n`);

  if (failed.length > 0) process.exitCode = 1;
}

void main();
