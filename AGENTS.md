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
- `npm run db:reset` — recrea el esquema en `DIRECT_URL` y vuelve a sembrar. **Borra pedidos reales.**

## Convenciones
- Idioma de la interfaz: español (es-MX). Código e identificadores en inglés.
- Precios: se guardan en **centavos** (`Int`), se formatean con `src/lib/money.ts`. `Price` y `formatMoney` son la única vía de salida.
- Datos del catálogo en `prisma/seed.ts`; los precios sembrados son **referencia** (`priceVerified: false`) y la tienda los marca con `REF`.
- Servicios de datos en `src/lib/services/*`; nunca consultar Prisma desde componentes de cliente.
- Server actions del panel en `src/app/admin/actions.ts`, con `requireAdmin()` y validación en `src/lib/validation.ts`.
- Sesiones: cookie `novix_session` con token hasheado (tabla `AdminSession`); sin secretos en el cliente.
- Webhook de pagos: `src/app/api/webhooks/payments/route.ts`, firma HMAC SHA256 con `PAYMENT_WEBHOOK_SECRET`.
- Marca: colores y tipografías en `src/app/globals.css` (`@theme`), logo en `src/components/brand/Logo.tsx`, mascota en `src/components/brand/Mascot.tsx` (variantes `main | controller | headphones | promo | support | loading | campaign`).
- Toda animación debe respetar `prefers-reduced-motion` (ver `globals.css`).

## Trampas conocidas
- `next lint` ya no existe en este proyecto: el script usa `eslint .` con `eslint.config.mjs` (flat config de `eslint-config-next`).
- Borrar/crear rutas con el dev server arriba deja tipos obsoletos en `.next/types` y `tsc` falla: borrar `.next` y reiniciar.
- `X-Frame-Options: DENY` en `next.config.ts` impide incrustar la tienda en iframes (incluido un harness de previsualización).
- Tests: los fixtures de `CartItem` necesitan `accent`, `art`, `priceVerified` y `categoryName`.
- `DATABASE_URL` usa el pooler de Supabase (6543, `pgbouncer=true`); `DIRECT_URL` (5432) es obligatorio para `prisma db push` y el seed.
