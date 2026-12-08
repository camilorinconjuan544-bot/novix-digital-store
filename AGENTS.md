# AGENTS.md — NØVIX DIGITAL STORE

## Producción
- Tienda: https://novix-digital-store.vercel.app · Panel: /admin
- Repo: github.com/camilorinconjuan544-bot/novix-digital-store (deploy automático desde `main`)
- BD: PostgreSQL en Supabase (`novix-digital-store`, us-east-1, pooler `aws-2-us-east-1`)
- Variables en Vercel: `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_STORE_NAME`,
  `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, `PAYMENT_WEBHOOK_SECRET`.
- `NEXT_PUBLIC_SITE_URL` se incrusta en el build: cambiarlo exige redeploy.

## Stack
Next.js 15 (App Router, React 19) · TypeScript · Tailwind CSS v4 · Framer Motion · Prisma 6 + PostgreSQL (Supabase) · Vitest.

## Comandos
- `npm run dev` — servidor en el puerto 12000.
- `npm run setup` — instala, genera Prisma, crea la BD y siembra datos.
- `npm run build` / `npm start` — build de producción y arranque.
- `npm run lint` (ESLint flat config) · `npm run typecheck` (tsc --noEmit) · `npm test` (Vitest contra `TEST_DATABASE_URL`, esquema `test`).
- `npx tsx scripts/smoke.ts` — comprueba rutas públicas, admin y API (requiere el servidor arriba).
- `npm run db:migrate` — nueva migración desde `schema.prisma` (local). `npm run db:deploy` — aplica `prisma/migrations`; es el camino de producción.
- `npm run db:reset` — recrea el esquema en `DIRECT_URL` y vuelve a sembrar. **Borra pedidos reales.**
- `npm run admin:password` — crea o restablece el administrador (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, mínimo 10 caracteres) y revoca sus sesiones. `db:seed` **no** cambia la contraseña de un usuario existente: para recuperar el acceso hay que usar este script contra la base real.
- CI: `.github/workflows/ci.yml` (push a `main` y PRs) corre tipos, lint, `npm test`,
  `prisma migrate deploy`, `prisma migrate diff --exit-code`, seed, build y smoke (incluye
  `/api/health`) contra un PostgreSQL 17 efímero. Si cambias variables de entorno necesarias para
  build o pruebas, actualízalas también ahí.

## Convenciones
- Idioma de la interfaz: español (es-MX). Código e identificadores en inglés.
- Precios: se guardan en **centavos** (`Int`), se formatean con `src/lib/money.ts`. `Price` y `formatMoney` son la única vía de salida.
- Datos del catálogo en `prisma/seed.ts`; los precios sembrados son **referencia** (`priceVerified: false`) y la tienda los marca con `REF`.
- Servicios de datos en `src/lib/services/*`; nunca consultar Prisma desde componentes de cliente.
- Server actions del panel en `src/app/admin/actions.ts`, con `requireAdmin()` y validación en `src/lib/validation.ts`.
- Sesiones: cookie `novix_session` con token hasheado (tabla `AdminSession`); sin secretos en el cliente.
- Migraciones: `db push` está prohibido en producción. Base nueva → `prisma migrate deploy`; base
  existente sin historial → `prisma migrate resolve --applied 0_init` y después `deploy` (ver README §6).
  Vitest recrea el esquema `test` con `prisma migrate reset`, así que una migración rota tumba la suite.
- Pedidos: el checkout manda `Idempotency-Key`; `POST /api/orders` responde `replayed: true` con el
  pedido existente. `Order.paidAt`/`paymentRef` los fija el servicio al pasar a `paid`; no los
  escribas a mano desde el panel.
- Analítica: el día de negocio se calcula en hora de Ciudad de México (`src/lib/time.ts`). El
  consolidado vive en `AnalyticsDaily` y corre por `/api/cron/analytics` (auth `CRON_SECRET`) con
  retención `ANALYTICS_RETENTION_DAYS`.
- Admin: TOTP con códigos de respaldo y cambio de contraseña están en `/admin/seguridad`; el login
  pide OTP solo si `totpEnabledAt` está definido. `revokeOtherSessions()` cierra el resto de sesiones.
- Recuperación por correo: `requestEmailCodeAction` guarda un código de 6 dígitos en `AdminEmailCode`
  (hash con sal por registro, TTL 10 min, 5 intentos) y lo manda con `src/lib/mail.ts` (Resend vía
  `RESEND_API_KEY`; sin la clave solo queda en el log del servidor). `resetPasswordWithEmailCodeAction`
  lo consume y revoca sesiones. La respuesta no revela si el correo existe.
- Equipo: `/admin/usuarios` es solo para `role === "owner"`; las acciones lo vuelven a comprobar con
  `requireOwner()`. Nunca permitas desactivar o degradar al último propietario activo ni la propia
  cuenta. Un `admin` gestiona la tienda, no al equipo.
- Recuperación de acceso: `/admin/recuperar` (pública, en `PUBLIC_ADMIN_PATHS` del middleware) pide
  correo + código de recuperación + contraseña nueva. Los códigos viven en `AdminRecoveryCode`
  (hash SHA-256, `usedAt` para el consumo único) y se generan en `/admin/seguridad` con la contraseña
  actual. El mismo código también se acepta en el paso OTP del login (`consumeRecoveryCode` en
  `src/app/admin/actions.ts`), que es el único camino cuando se perdió el teléfono del 2FA.
- Webhook de pagos: `src/app/api/webhooks/payments/route.ts`, firma HMAC SHA256 con `PAYMENT_WEBHOOK_SECRET`. Un `OrderError` se traduce a su código HTTP (409/422) y se audita; nunca debe escapar como 500.
- Transiciones de pedido: `STATUS_TRANSITIONS` en `src/lib/services/orders.ts`. `pending → paid` es válido porque el webhook puede confirmar el pago antes de que el equipo marque `awaiting_payment`. La escritura usa `updateMany` condicionado al estado leído para no pisar cambios concurrentes.
- Cabeceras de seguridad: solo en `next.config.ts`. El middleware únicamente protege `/admin` y añade `X-Robots-Tag`; no debe volver a fijar `X-Frame-Options` (lo sobrescribía con un valor más laxo).
- Fechas en SQL crudo: `Prisma` guarda `DateTime` como `timestamp(3)` **sin** zona. Para agrupar por
  día local hay que hacer `("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/Mexico_City')`; un
  solo `AT TIME ZONE` interpreta el valor como local y desplaza el día. Hay prueba de regresión.
- Rutas públicas: home, catálogo, combos, categorías y sitemap son ISR (`revalidate`); si agregas un
  `force-dynamic` o lees `cookies()`/`headers()` en una de ellas, pierdes la caché. Las mutaciones del
  panel llaman `revalidatePath` para no servir catálogo viejo.
- Datos personales en rutas públicas: `/pedido/[code]` enmascara correo y teléfono con `src/lib/mask.ts`. No imprimir `customerEmail`/`customerPhone` completos en páginas accesibles por folio.
- Marca: colores y tipografías en `src/app/globals.css` (`@theme`), logo en `src/components/brand/Logo.tsx`, mascota en `src/components/brand/Mascot.tsx` (variantes `main | controller | headphones | promo | support | loading | campaign`).
- Toda animación debe respetar `prefers-reduced-motion` (ver `globals.css`).

## Trampas conocidas
- `next lint` ya no existe en este proyecto: el script usa `eslint .` con `eslint.config.mjs` (flat config de `eslint-config-next`).
- Borrar/crear rutas con el dev server arriba deja tipos obsoletos en `.next/types` y `tsc` falla: borrar `.next` y reiniciar.
- `X-Frame-Options: DENY` en `next.config.ts` impide incrustar la tienda en iframes (incluido un harness de previsualización).
- Tests: los fixtures de `CartItem` necesitan `accent`, `art`, `priceVerified` y `categoryName`.
- `DATABASE_URL` usa el pooler de Supabase (6543, `pgbouncer=true`); `DIRECT_URL` (5432) es obligatorio para `prisma db push` y el seed.
- En este sandbox `DATABASE_URL`/`DIRECT_URL` pueden apuntar a una base remota **compartida con otra
  versión de la app** (historial `_prisma_migrations` distinto, tablas de proveedores/ledger). Antes de
  correr `prisma migrate deploy` o `resolve`, verifica el historial con
  `select migration_name from _prisma_migrations`. Para validar migraciones usa el PostgreSQL local
  (`?schema=devlocal`) o `TEST_DATABASE_URL`; nunca migres la remota a ciegas.
- Dependencias: `npm audit` solo queda limpio con saltos mayores (`next@16`, `prisma@7`); no correr `npm audit fix --force` a ciegas. Next 16 renombra `middleware` a `proxy` y Prisma 7 cambia el generador y el modo ESM: hacerlo en un PR aparte con tipos, pruebas, build y smoke verdes.
