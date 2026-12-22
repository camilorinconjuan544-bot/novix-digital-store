# AGENTS.md — NØVIX DIGITAL STORE

## Producción
- Tienda: https://novix-digital-store.vercel.app · Panel: /admin
- Repo: github.com/camilorinconjuan544-bot/novix-digital-store (deploy automático desde `main`)
- BD: PostgreSQL en Supabase (`novix-digital-store`, us-east-1, pooler `aws-2-us-east-1`)
- Variables en Vercel: `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_STORE_NAME`,
  `NEXT_PUBLIC_CONTACT_EMAIL`, `PAYMENT_WEBHOOK_SECRET`.
- `NEXT_PUBLIC_SITE_URL` se incrusta en el build: cambiarlo exige redeploy. El número de WhatsApp
  vive en `src/lib/constants.ts` (`WHATSAPP_NUMBER`) y también exige redeploy al cambiarlo.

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
- Idioma de la interfaz: español (Colombia, `es-CO`). Código e identificadores en inglés.
- Moneda: **COP**, sin decimales en pantalla (`src/lib/money.ts`). Los precios siguen guardados en centavos enteros; 1 COP = 100 centavos. Métodos de pago del sitio: transferencia Bancolombia, Nequi/Daviplata y WhatsApp (el valor interno `oxxo` de `PaymentMethod` quedó del catálogo original y solo cambia la etiqueta).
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
- Analítica: el día de negocio se calcula en hora de Colombia (`America/Bogota`, `src/lib/time.ts`). El
  consolidado vive en `AnalyticsDaily` y corre por `/api/cron/analytics` (auth `CRON_SECRET`) con
  retención `ANALYTICS_RETENTION_DAYS`.
- Admin: TOTP con códigos de respaldo y cambio de contraseña están en `/admin/seguridad`; el login
  pide OTP solo si `totpEnabledAt` está definido. `revokeOtherSessions()` cierra el resto de sesiones.
- Webhook de pagos: `src/app/api/webhooks/payments/route.ts`, firma HMAC SHA256 con `PAYMENT_WEBHOOK_SECRET`. Un `OrderError` se traduce a su código HTTP (409/422) y se audita; nunca debe escapar como 500.
- Transiciones de pedido: `STATUS_TRANSITIONS` en `src/lib/services/orders.ts`. `pending → paid` es válido porque el webhook puede confirmar el pago antes de que el equipo marque `awaiting_payment`. La escritura usa `updateMany` condicionado al estado leído para no pisar cambios concurrentes.
- Cabeceras de seguridad: solo en `next.config.ts`. El middleware únicamente protege `/admin` y añade `X-Robots-Tag`; no debe volver a fijar `X-Frame-Options` (lo sobrescribía con un valor más laxo).
- Fechas en SQL crudo: `Prisma` guarda `DateTime` como `timestamp(3)` **sin** zona. Para agrupar por
  día local hay que hacer `("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/Bogota')`; un
  solo `AT TIME ZONE` interpreta el valor como local y desplaza el día. Hay prueba de regresión.
- Rutas públicas: home, catálogo, combos, categorías y sitemap son ISR (`revalidate`); si agregas un
  `force-dynamic` o lees `cookies()`/`headers()` en una de ellas, pierdes la caché. Las mutaciones del
  panel llaman `revalidatePath` para no servir catálogo viejo.
- Datos personales en rutas públicas: `/pedido/[code]` enmascara correo y teléfono con `src/lib/mask.ts`. No imprimir `customerEmail`/`customerPhone` completos en páginas accesibles por folio.
- Marca (tema activo: **Cromo**, dirección 12): colores y tipografías en `src/app/globals.css` (`@theme`). Base plateada `#E6E8EE`, superficie `#F8F9FB`, violeta primario `#7C3AED`, cian secundario `#06B6D4`, rosa acento `#F472B6`, tinta `#0A0A0A`; Anton para titulares, Manrope para texto y JetBrains Mono para etiquetas. El fondo global lleva retícula de cromo, glows violeta/cian y una esfera metálica (`chrome-orb`); `colorScheme` es `light`. El símbolo oficial es **Shinobi Fox** (`src/components/brand/ShinobiFox.tsx`): `ShinobiFoxIcon` es la versión simplificada para header, footer, admin, favicon, iconos PWA y OG; `ShinobiFoxMark` es la versión detallada para previews. `Logo` (`src/components/brand/Logo.tsx`) ya usa Shinobi Fox en todas sus variantes. Los assets de marca viven en `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png`, `public/icons/icon-{192,512}.png`, `public/icons/maskable-512.png`, `public/brand/*.svg` y `/api/og` (subir `OG_IMAGE_VERSION` al rediseñar la tarjeta). La mascota de cuerpo completo sigue siendo NØVA (`src/components/brand/MascotSignal.tsx`: cassette, cola de onda, antenas y señal) y es la que usan las páginas reales (checkout, combos, FAQ, contacto, carrito, admin login). `FoxMark.tsx` y la mascota legacy `Mascot.tsx` quedan solo para previews antiguos.
- Home real: `src/components/home/CromoHome.tsx` renderiza la dirección 12 con datos reales de `getProducts`, tarjetas de producto, cómo funciona con stepper, seguimiento con consola oscura y FAQ. La sección 04 / Marca con NØVA se eliminó de la home. Acepta un `hero` opcional; la home usa `src/components/home/NovixTvHero.tsx` con la dirección **Editorial** elegida: titular “La señal, sin ruido.”, precio, ficha y CTA de compra a un lado, y la pantalla de marca al otro. No hay panel remoto, barra de canal, canalera, ticker ni atajos visibles. La home usa el header/footer global (`StoreChrome` ya no los oculta en `/`).
- Resiliencia sin BD: `src/lib/fallback-catalog.ts` contiene productos, categorías y combos de demostración. `getProducts`, `getCategories`, `getProduct`, `getRelatedProducts`, `getCombos` y `getOrderByCode` capturan errores de Prisma y devuelven esos datos para que la tienda siga navegable si PostgreSQL no está disponible; el checkout real sigue necesitando la BD para crear pedidos.
- Admin TV (prototipo): `/preview/admin-tv` muestra cómo el administrador cargaría videos/imágenes, editaría publicidad, color, CTA y rotación de NØVIX TV. Es una maqueta interactiva con estado local; al aprobarse, debe entrar como `/admin/tv` y persistir las señales en la base de datos.
- Previews de dirección estética: `src/app/preview/estilos` (índice) y `/preview/estilos/1..4` (Editorial, Frecuencia, Casa, Terminal).
- Ronda 2 de direcciones: `/preview/estilos/5` (Cine), `/6` (Museo), `/7` (Pixel) y `/8` (Vinilo). Comparten `src/app/preview/estilos/ronda2.tsx` (logos y layout) y `ronda2.css` (tramas). Las paletas salen de UI UX Pro Max (video streaming, e-commerce luxury, digital products, music streaming); la app real ya usa Cromo (dirección 12).
- Propuestas de la pantalla NØVIX TV: `/preview/tv-formas` muestra cuatro tratamientos (Cine total, Marco cromo, NØVA conduce y Editorial). Ninguno incluye panel remoto, canalera, ticker ni atajos visibles; sirven para elegir el diseño antes de pasarlo a la home.
- Propuestas de cabecera: `/preview/header-formas` muestra cuatro entradas (Cápsula cromo, Editorial, Consola NØVIX y Boutique). Todas usan `NAV_LINKS`, el logo oficial y el WhatsApp real; sirven para elegir antes de tocar `src/components/layout/Header.tsx`.
- Mejoras de la cápsula: `/preview/header-capsula` muestra cuatro refinamientos de la Cápsula cromo (Aire, Dividida, Señal integrada y Cromo total), todos con placa SEÑAL ABIERTA / HOY · 24/7 y WhatsApp circular.
- Segunda ronda de cápsula: `/preview/header-capsula-2` propone Isla, Doble, Clara y Monolito; cambia la estructura (cápsulas flotantes, dos cápsulas, modo papel y una sola pieza) manteniendo la placa de señal y el WhatsApp circular.
- Isla sin blanco: `/preview/header-capsula-3` propone Humo, Línea, Grafito y Verde para bajar el contraste de la Isla; elimina la placa crema y las pastillas blancas.
- Header global: se aplicó la dirección Isla (`/preview/header-capsula-2#v2-isla`) en `src/components/layout/Header.tsx`. Elimina la barra superior, usa logo fuera de las cápsulas, navegación en cápsula oscura y placa crema SEÑAL ABIERTA / HOY · 24/7. Las acciones usan la variante Sin cápsula: WhatsApp y carrito quedan como piezas sueltas con borde fino.
- Acciones Isla: `/preview/acciones-isla` compara cuatro mejoras del bloque señal + WhatsApp + carrito: Una pieza, Sin cápsula, Carrito icono y Grafito. Muestra close-up y header completo.
- Catálogo 4: `/preview/catalogo-4` compara cuatro formas de presentar los planes: Portada (precio sobre carátula), Lista (horizontal), Compacta (4 columnas) y Editorial (sin caja). Usa FALLBACK_PRODUCTS y BrandArt.
- Catálogo Compacta 2.0: `/preview/catalogo-compacta` lleva la rejilla compacta a 4 columnas con filtros por categoría, contador animado, ticker de marquee, entrada escalonada, brillo por marca, barrido de carátula y botón + con rotación.
- Compacta 2.0 aplicada: el home usa `CompactCatalogSection` (filtros + ticker + CTA de catálogo) y `/catalogo` usa `CompactProductCard` en 4 columnas. Mantiene carrito real y `lastAdded`.
- Confianza 4: `/preview/confianza-4` compara cuatro mejoras para la franja de confianza: Cinta negra (contraste + 01–04), Sellos (crema editorial), Proceso (línea de tiempo) y Tira (una línea compacta).
- Cinta negra aplicada: el home usa `TrustCintaNegra` (franja oscura, 01–04, iconos rosa). Reemplaza la franja clara anterior.
- Catálogo home en negro: `CompactCatalogSection` usa fondo `bg-bone`, tarjetas `CompactProductCard dark`, filtros activos rosa y CTA oscuro con borde rosa. `/catalogo` conserva la versión clara.
- Login admin: Fusión aplicada. Split oscuro con esfera orbital NØ, anillos y marquesina cinética; formulario editorial claro sin tarjeta, campos subrayados, toggle de contraseña, OTP y error. Sin mascota.
- Preview 5 ideas login admin: `/preview/admin-login-4` (noindex) sin mascota, con órbita, cinética, aurora, terminal y fusión; transiciones framer-motion, spotlight, partículas y terminal viva.
- Preview 4 ideas «Cómo funciona»: `/preview/como-4` (noindex) con riel editorial, cinta negra, acordeón y stepper interactivo; selector superior y transiciones.
- Home «Cómo funciona»: stepper interactivo elegido de `/preview/como-4`, en `src/components/home/ComoFuncionaStepper.tsx`; pestañas 01–03, panel de detalle, barra de progreso y botón Siguiente.
- Preview 4 ideas «Seguimiento»: `/preview/seguimiento-4` (noindex) con consola, ticket, radar y timeline; la home usa la consola (01), con formulario real en tono oscuro.
- Laboratorio de librerías: `/preview/labs` (noindex) muestra Motion, affectUI y Remotion. Usa `motion/react`, componentes copiados de affectUI (`src/components/affectui`, MIT) y una composición Remotion (`src/remotion/NovixSting.tsx`) con `@remotion/player`. No está aplicado al home.
- Direcciones del laboratorio: `/preview/labs/opciones` (noindex) compara 4 direcciones visuales (cine cromado, HUD, transmisión y toma total) para aplicar Motion, affectUI y Remotion; no toca el home.
- Home con dirección 04: `NovixTvHero` usa Motion (parallax/tilt/entrada) y `SeguimientoConsola` usa affectUI (`ProgressTracker` con skin HUD).
- FAQ del home: `MesaRespuestas` (elegida como 03) usa lista activa + panel de respuesta con Motion y `TextReveal`.
- Preview FAQ: `/preview/labs/faq` (noindex) compara 4 mejoras de la sección de preguntas usando Motion y affectUI (`TextReveal`, `NumberTicker`).
- Preview cabecera: `/preview/labs/header` (noindex) compara 4 ideas de header: isla, consola, editorial y buscador.
- Header real: variante 01 "Isla de señal" (`src/components/layout/Header.tsx`), isla flotante con nav segmentada y pastilla activa Motion.
- Paleta del header: "Nocturna / ácido" (`#08080C`, `#07070A`, `#A3E635`, `#F2F4F8`) aplicada a la isla, acciones y menú móvil.
- Preview colores: `/preview/labs/header-colors` (noindex) compara 4 colorways para la isla: marfil/bronce, nocturna/ácido, azul/cian y porcelana/magenta.
- Preview colores cómo funciona: `/preview/labs/como-colors` (noindex) compara 4 colorways del stepper: marfil/bronce, nocturna/ácido, azul/cian y porcelana/magenta.
- Sección Cómo funciona: paleta "Nocturna / ácido" aplicada en `ComoFuncionaStepper.tsx` para acompañar el header.
- Logos 08: `/preview/labs/logos` (noindex) con 4 marcas nuevas en `LogoUniqueMarks.tsx`: Prisma, Loop, Tape y Key. Incluye lockup, header y favicon a 64/32/16 px.
- Logos 09: `/preview/labs/logos-09` (noindex) con 4 marcas sin mascota en `LogoMinimalMarks.tsx`: Mono, Pulse, Disc y Frame.
- Logos 10: `/preview/labs/logos-10` (noindex) con 4 personalidades en `LogoPersonalityMarks.tsx`: Luxe, Arcade, Tag y Monolith.
- Logos 11: `/preview/labs/logos-11` (noindex) con 4 símbolos en `LogoWorldMarks.tsx`: Ojo, Tótem, Chispa y Nudo.
- Logos 12: `/preview/labs/logos-12` (noindex) con 4 arquetipos en `LogoMythMarks.tsx`: Corona, Portal, Espiral y Ancla.
- Logos 13: `/preview/labs/logos-13` (noindex) con 4 wordmarks en `LogoTypeMarks.tsx`: Corte, Sello, Eco y Bloque.
- Logos 14: `/preview/labs/logos-14` (noindex) con 4 lockups de mascota en `LogoMascotMarks.tsx`: Insignia, Sticker, Sello y Silueta.
- Ronda 3 de direcciones: `/preview/estilos/9` (Aurora), `/10` (Solar), `/11` (Trópico) y `/12` (Cromo). Usan los mismos `ronda2.tsx`/`ronda2.css`; Aurora es glass/orbes, Solar brutalismo cálido, Trópico color caribe y Cromo Y2K. La app real ya usa Cromo (dirección 12); las demás direcciones quedan como previews. Son páginas autocontenidas para comparar y elegir una dirección; al aprobar una, aplicarla al resto de la app. La dirección 2 (Frecuencia neón) tiene flujo completo: `/preview/estilos/2` (home), `/catalogo`, `/producto/[slug]`, `/checkout` y `/pedido/[code]`; el shell compartido vive en `src/app/preview/estilos/2/neon.tsx`.
- Imágenes de producto: `BrandArt` (`src/components/brand/BrandArt.tsx`) dibuja el logo de la plataforma en estilo neón. La marca se resuelve en `src/lib/brands.ts` con palabras clave sobre nombre y slug; si no hay coincidencia genera un rótulo con el nombre y un color estable. Producto nuevo = imagen automática; para una plataforma nueva, agregar una entrada en `BRANDS` con color, etiqueta y palabras clave (el trazado del logo es opcional: sin él se usa el nombre como rótulo). `AbstractArt` queda solo para categorías y combos.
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
- Logo principal: wordmark NOVIX con degradado rosa-violeta-cian y X de dos cintas, en `src/components/brand/WordmarkLogo.tsx`; `Logo.tsx` expone variantes y tonos claro/oscuro; `src/app/icon.svg` es la X.
- Sistema visual: tokens `brand-pink #ff2e8b`, `brand-violet #7c3aed`, `brand-cyan #22d3ee`; utilidades `.brand-gradient`, `.brand-gradient-text`, `.brand-gradient-line`; no usar verde lima en UI principal.
