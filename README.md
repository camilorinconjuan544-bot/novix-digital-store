# NØVIX DIGITAL STORE

> **TU ENTRETENIMIENTO. SIN LÍMITES.**

Tienda digital de entretenimiento (streaming, música, anime y herramientas digitales) con identidad
de marca propia, catálogo administrable, carrito, checkout sin registro, seguimiento de pedidos y
panel administrativo con analíticas.

- Idioma del sitio: **español (México)**.
- Moneda: **MXN** (precios almacenados en centavos, enteros).
- No se procesan cobros automáticos: el pago se coordina y valida manualmente con el cliente.

### Producción

| Pieza | Dónde |
| --- | --- |
| Tienda | <https://novix-digital-store.vercel.app> |
| Panel | <https://novix-digital-store.vercel.app/admin> |
| Código | <https://github.com/camilorinconjuan544-bot/novix-digital-store> |
| Base de datos | PostgreSQL en Supabase (proyecto `novix-digital-store`, región `us-east-1`) |
| Hosting | Vercel (deploy automático desde `main`) |

Variables de producción cargadas en Vercel: `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SITE_URL`,
`NEXT_PUBLIC_STORE_NAME`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL` y
`PAYMENT_WEBHOOK_SECRET`. Las credenciales del administrador no viven en el código.

---

## 1. Stack

| Capa | Tecnología |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Components, Server Actions) |
| Lenguaje | TypeScript (modo estricto) |
| UI | Tailwind CSS v4 + sistema de diseño propio (`.display`, `chamfer-sm`, `hairline-grid`) |
| Animación | Framer Motion (respetando `prefers-reduced-motion`) |
| Datos | Prisma ORM + PostgreSQL (Supabase en producción) |
| Autenticación | Sesiones opacas en base de datos + cookie `httpOnly` (`novix_session`) |
| Validación | Zod (entrada de formularios y API) |
| Imágenes sociales | `next/og` (ImageResponse) en `/api/og` |
| Pruebas | Vitest (unitarias + integración con base de datos temporal) |

Fuentes autoalojadas en `public/fonts` (`anton`, `manrope`, `jetbrains-mono`), sin llamadas a
Google Fonts en tiempo de ejecución.

---

## 2. Puesta en marcha

Requisitos: Node.js 20+, npm.

```bash
npm install
cp .env.example .env      # completar valores reales
npm run setup             # prisma db push + seed inicial
npm run dev               # http://localhost:12000
```

El seed crea categorías, productos, combos, un administrador y datos de demostración del catálogo.
Las credenciales del administrador salen de `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`.

> Los precios del catálogo se siembran como **precios de referencia** (`priceVerified = false`).
> Se muestran con la etiqueta `REF` hasta que el equipo confirme cada precio desde el panel.
> No hay precios inventados presentados como definitivos.

### Variables de entorno

| Variable | Requerida | Descripción |
| --- | --- | --- |
| `DATABASE_URL` | Sí | PostgreSQL. En local apunta al esquema `dev`; en producción, al pooler en modo transacción (6543) con `?pgbouncer=true&connection_limit=1` sobre `public`. |
| `DIRECT_URL` | Sí | Conexión de sesión (puerto 5432) para `db push`, seed y migraciones. |
| `TEST_DATABASE_URL` | Solo tests | PostgreSQL de pruebas; la suite usa el esquema `test`. |
| `NEXT_PUBLIC_SITE_URL` | Sí | URL pública, usada en metadatos, sitemap y Open Graph. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Sí | Número de WhatsApp Business, solo dígitos con lada internacional. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Correo público de contacto (por defecto `hola@novix.store`). |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` / `SEED_ADMIN_NAME` | Solo seed | Administrador inicial. |
| `PAYMENT_WEBHOOK_SECRET` | No | Secreto HMAC para validar `/api/webhooks/payments`. Si está vacío, el endpoint responde `503`. |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | No | Rate limit compartido entre instancias. Sin ellas cada instancia de Vercel lleva su propia cuenta y el límite real se multiplica por el número de instancias. |
| `CRON_SECRET` | No | Secreto que Vercel envía como `Authorization: Bearer` al job de `/api/cron/analytics`. Sin él, el endpoint solo acepta llamadas desde localhost. |
| `ANALYTICS_RETENTION_DAYS` | No | Días de eventos crudos que se conservan (por defecto `90`). |
| `CSP_ENFORCE` | No | `1` cambia la Content-Security-Policy de *report-only* a bloqueante. Actívalo solo cuando la política no registre violaciones legítimas. |
| `RESEND_API_KEY` | No | Proveedor de correo para los códigos de recuperación del panel. Sin ella el código se escribe en el log del servidor y la pantalla lo avisa. |
| `MAIL_FROM` | No | Remitente verificado en Resend (`NØVIX <no-reply@tudominio>`). |

Tres esquemas conviven en la misma base: `dev` (tu máquina), `public` (producción) y `test`
(Vitest). Así `npm run db:reset` en local nunca puede borrar pedidos reales.

No se requieren claves privadas en el frontend. Ninguna credencial de cliente se almacena.

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en el puerto 12000. |
| `npm run build` / `npm start` | Build de producción y arranque. |
| `npm run lint` | ESLint de Next.js. |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm test` | Suite de Vitest contra `TEST_DATABASE_URL` (esquema `test`, no toca producción). |
| `npm run smoke` | Comprueba rutas públicas, protegidas y APIs contra un servidor en marcha. |
| `npm run db:migrate` | Crea una migración nueva a partir de `schema.prisma` (entorno local). |
| `npm run db:deploy` | Aplica las migraciones pendientes de `prisma/migrations`. Es lo que debe correr en producción. |
| `npm run db:push` | Sincroniza el esquema sin historial. Solo para experimentos desechables: **nunca** en producción. |
| `npm run db:seed` | Siembra catálogo, combos y administrador. |
| `npm run db:reset` | Recrea el esquema en `DIRECT_URL` y vuelve a sembrar. **Borra los datos reales.** |
| `npm run admin:password` | Crea el administrador o restablece su contraseña (`ADMIN_EMAIL`, `ADMIN_PASSWORD`) y revoca sus sesiones. |

`BASE_URL=https://dominio.com npm run smoke` permite auditar un despliegue real.

Para recuperar el acceso al panel si se pierde la contraseña (el seed **no** actualiza un usuario
existente), se ejecuta el script contra la base real:

```bash
DATABASE_URL="postgresql://...:5432/postgres?schema=public" \
ADMIN_EMAIL=admin@novix.store ADMIN_PASSWORD='una-clave-larga-y-unica' \
npm run admin:password
```

---

## 3. Mapa de rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Inicio: hero con personaje, categorías, destacados, combos, confianza y cierre. |
| `/catalogo` | Catálogo completo con búsqueda, filtros de disponibilidad, orden y chips de categoría. |
| `/streaming`, `/musica`, `/anime`, `/digital` | Categorías (mismo explorador, categoría fijada). |
| `/combos` | NØVIX DUO, TRIPLE y MAX con ahorro calculado sobre precios publicados. |
| `/producto/[slug]` | Ficha: modalidad, duración, condiciones, disponibilidad, cantidad y compra. |
| `/checkout` | Datos del cliente, método de pago, aceptación legal y resumen. |
| `/pedido/[code]` | Seguimiento público por folio, historial y CTAs de WhatsApp. |
| `/faq`, `/contacto` | Preguntas frecuentes y compositor de mensajes para WhatsApp. |
| `/terminos`, `/privacidad` | Documentos legales. |
| `/admin/login` | Acceso al panel (público). |
| `/admin/recuperar` | Recuperación de acceso: código al correo o código guardado (público). |
| `/admin/usuarios` | Equipo del panel: altas, roles, bajas y reposición de contraseñas (solo propietario). |
| `/admin`, `/admin/productos`, `/admin/pedidos`, `/admin/clientes`, `/admin/promociones`, `/admin/analiticas` | Panel privado. |
| `/api/orders` | Creación de pedidos (POST). |
| `/api/events` | Analítica de primera parte (POST, mismo origen, con rate limit). |
| `/api/og` | Imagen Open Graph generada al vuelo. |
| `/api/webhooks/payments` | Confirmación de pago firmada (HMAC SHA-256). |
| `/sitemap.xml`, `/robots.txt` | SEO técnico. |

---

## 4. Arquitectura

```
src/
  app/                 Rutas (App Router), APIs y Server Actions
    admin/(panel)/     Panel privado protegido por middleware
  components/
    brand/             Logo, personaje (Mascot) y arte generativo (AbstractArt)
    shop/              Catálogo, carrito, checkout, combos, contacto
    layout/            Header, footer, navegación móvil y chrome de tienda
    ui/                Primitivas (Button, Price, Badge, Skeleton, Reveal…)
  lib/
    services/          Lógica de negocio: catálogo, combos, pedidos, clientes, analíticas
    auth.ts            Sesiones, hash de contraseñas y guardas de rol
    validation.ts      Esquemas Zod compartidos
    cart.ts            Cálculo de totales y descuentos de combo
    whatsapp.ts        Plantillas de mensajes y enlaces wa.me
prisma/
  schema.prisma        Modelo de datos
  seed.ts              Datos iniciales
tests/                 Vitest (unitarias + integración de pedidos)
docs/                  ARCHITECTURE.md, DEPLOY.md
```

Detalle de modelo de datos, flujos y decisiones: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
Checklist de producción: [`docs/DEPLOY.md`](docs/DEPLOY.md).

### Modelo de datos (resumen)

- `Category` → `Product` (1:N). Cada producto guarda modalidad, duración, condiciones, precio en
  centavos, precio anterior opcional, disponibilidad, acento y motivo de arte.
- `Combo` guarda los slugs de producto y el porcentaje de descuento. El ahorro **siempre** se
  recalcula sobre los precios vigentes del catálogo.
- `Order` + `OrderItem` guardan una **copia** de nombre, modalidad, duración y precio unitario al
  momento de la compra, para que un cambio de precio no altere pedidos históricos.
- `OrderEvent` es la bitácora de estados de cada pedido.
- `Admin` + `Session` gestionan el acceso al panel; `AuditLog` registra operaciones administrativas.
- `Customer` agrupa pedidos por correo para el panel de clientes.
- `SiteEvent` alimenta las analíticas (visitas, vistas de producto, inicios de checkout, pedidos).

### Flujo comercial

1. Catálogo → ficha → `Agregar al carrito` (carrito persistido en `localStorage`).
2. Carrito lateral → `Continuar compra` → `/checkout`.
3. El cliente deja nombre, correo, WhatsApp, notas y método de pago; acepta términos.
4. `POST /api/orders` valida con Zod, recalcula precios y descuentos **en el servidor**, crea el
   pedido con folio `NVX-XXXXXX` y responde con el código.
5. El cliente ve `/pedido/[code]` con instrucciones de pago y botones de WhatsApp.
6. El administrador avanza el estado: `pending → awaiting_payment → paid → processing → delivered`
   (o `cancelled`). Las transiciones inválidas se rechazan en el servidor.

### Seguridad

- Middleware protege `/admin/**` y redirige a `/admin/login`; las Server Actions vuelven a validar
  la sesión y el rol (nunca se confía solo en el middleware).
- Sesiones opacas de 32 bytes, guardadas hasheadas (SHA-256) con expiración de 7 días; cookie
  `httpOnly`, `sameSite=lax` y `secure` en producción.
- Contraseñas con bcrypt (coste 12).
- Validación Zod en cliente y servidor; saneamiento de teléfono y correo.
- Rate limit en `POST /api/orders`, `POST /api/events` y el login del panel (5 intentos por correo y
  20 por IP cada 10 minutos). Usa Redis (Upstash) cuando `UPSTASH_REDIS_REST_*` está definido y cae a
  memoria por instancia si no; la respuesta y la auditoría son idénticas en ambos modos. La IP del
  cliente se toma de `x-real-ip` o del último salto de `x-forwarded-for` (`src/lib/http.ts`), el que
  fija el proxy y no puede falsificar el cliente.
- Segundo factor TOTP obligatorio si el administrador lo activa, con códigos de respaldo de un solo
  uso. La contraseña se cambia desde `/admin/seguridad` y la acción revoca las demás sesiones.
- Recuperación por correo (`/admin/recuperar`): pide un código de 6 dígitos a `AdminEmailCode`
  (hash SHA-256 con sal por registro, vence en 10 minutos, 5 intentos y un solo uso). Con el código
  se pone la contraseña nueva y se cierran todas las sesiones. La respuesta es la misma exista o no
  la cuenta, y los envíos tienen rate limit por correo y por IP. Con `RESEND_API_KEY` sale por
  Resend; sin ella queda en el log del servidor y la pantalla lo dice.
- Códigos guardados (`/admin/seguridad`): ocho códigos `XXXX-XXXX-XXXX-XXXX` de 64 bits, hasheados y
  de un solo uso, para cuando no hay acceso al correo. También se aceptan en el paso del segundo
  factor, que es el único camino si además se perdió el teléfono. El último recurso sigue siendo
  `npm run admin:password` en el servidor.
- Equipo (`/admin/usuarios`, solo propietario): altas con contraseña temporal, cambio de rol,
  desactivación (cierra sesiones) y reposición de contraseña. Un administrador no puede tocarlo, y
  nunca puede quedar la tienda sin un propietario activo. Cada movimiento queda en `AuditLog`.
- Pedidos idempotentes: el checkout envía `Idempotency-Key` y `POST /api/orders` devuelve el pedido
  ya creado (`replayed: true`) en lugar de duplicarlo si el cliente reintenta.
- Content-Security-Policy generada en el middleware. Arranca en modo *report-only*; `CSP_ENFORCE=1`
  la vuelve bloqueante.
- Webhooks de pago con HMAC SHA-256 y comparación en tiempo constante; el monto se contrasta con el
  total del pedido. Una transición de estado no permitida responde 4xx (no 500) y queda en auditoría.
- Cabeceras de seguridad (`X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`) declaradas una sola vez en `next.config.ts`, para todas las rutas.
- La ficha pública `/pedido/[code]` muestra correo y teléfono enmascarados (`src/lib/mask.ts`): el
  folio no basta para cosechar datos de contacto.
- Nunca se piden ni almacenan contraseñas de plataformas del cliente.

### WhatsApp Business

`src/lib/whatsapp.ts` centraliza el número y las plantillas (producto, pedido, pago, soporte,
seguimiento). Todos los botones generan un enlace `wa.me` con el mensaje precargado; **el envío
siempre lo confirma el usuario**. No hay envíos automáticos ni conversaciones simuladas.

### Analítica

`PageViewTracker` y `ProductViewTracker` envían eventos con `navigator.sendBeacon` a `/api/events`.
El panel calcula visitas, vistas por producto, conversión, ingresos cobrados, ticket promedio y
pedidos pendientes a partir de `SiteEvent` y `Order`.

Los eventos crudos se consolidan por día de negocio (calendario de Ciudad de México, no UTC) en la
tabla `AnalyticsDaily` mediante `/api/cron/analytics`, que además purga lo que supera
`ANALYTICS_RETENTION_DAYS`. El job es idempotente: recalcula el mismo día sin duplicar filas.

`GET /api/health` responde `{ ok, database, latencyMs }` y sirve como sonda de Vercel o de monitoreo.

---

## 5. Pruebas y calidad

```bash
npm run typecheck
npm test
npm run build
npm run smoke     # con el servidor levantado
```

La suite cubre cálculo de carrito y combos, formato de moneda, plantillas de WhatsApp, esquemas de
validación (incluidas fechas de combos), utilidades de seguridad (IP de proxy, mismo origen, rate
limit, enmascarado de datos), TOTP contra los vectores de la RFC 6238, el calendario de negocio y el
flujo real de creación de pedidos contra un esquema PostgreSQL aislado (incluye descuento de combo,
productos agotados, inactivos e inexistentes, idempotencia y transiciones de estado, entre ellas el
paso directo de `pending` a `paid` que dispara el webhook). El consolidado de analítica se prueba
contra la base: agrupa por día de negocio, no duplica al repetirse y purga lo que sale de la
ventana de retención.

Cada push a `main` y cada pull request ejecutan `.github/workflows/ci.yml`: instala dependencias,
genera Prisma, corre tipos, lint, pruebas, aplica las migraciones, verifica que no falte ninguna,
construye para producción y hace smoke (incluida la sonda `/api/health`) contra un PostgreSQL 17
efímero.

---

## 6. Migraciones y despliegue de base de datos

El esquema vive en `prisma/migrations`. `db push` ya no forma parte del camino de despliegue.

Una base creada antes de existir el historial de migraciones (por ejemplo, producción) se adopta
marcando la línea base como aplicada y luego aplicando el resto:

```bash
DATABASE_URL="...public" DIRECT_URL="...:5432/postgres" npx prisma migrate resolve --applied 0_init
DATABASE_URL="...public" DIRECT_URL="...:5432/postgres" npx prisma migrate deploy
```

`1_audit_hardening` usa `IF NOT EXISTS` justamente por eso: si la base ya había ganado parte de
esas columnas por fuera del historial, la migración solo crea lo que falta en lugar de abortar.

`2_admin_recovery_codes` y `3_admin_email_codes` siguen el mismo criterio: crean `AdminRecoveryCode`
y `AdminEmailCode` solo si faltan.

Después, cada cambio de `schema.prisma` se acompaña de su migración (`npm run db:migrate`) y se
aplica con `npm run db:deploy`. CI verifica con `prisma migrate diff --exit-code` que las migraciones
reproduzcan exactamente el esquema y la suite de Vitest recrea el esquema de pruebas con
`prisma migrate reset`, así que una migración rota falla antes del build.

## 7. Integraciones pendientes de configurar por el negocio

Estas piezas están implementadas pero requieren datos reales; no se simulan:

1. **WhatsApp**: número real en `NEXT_PUBLIC_WHATSAPP_NUMBER`.
2. **Datos de pago**: cuentas SPEI / referencia OXXO que el equipo envía manualmente al confirmar.
3. **Pasarela de pagos** (opcional): configurar `PAYMENT_WEBHOOK_SECRET` y adaptar el payload del
   proveedor en `/api/webhooks/payments`.
4. **Verificación de precios**: revisar cada producto y activar “precio verificado” en el panel.
5. **Revisión legal** de `/terminos` y `/privacidad` por asesoría jurídica.
6. **Analítica externa** (opcional): la analítica propia ya funciona sin terceros.

---

## 8. Créditos

Marca, logotipo, personaje y sistema visual: identidad original de NØVIX DIGITAL STORE.
Las plataformas mencionadas (Netflix, Spotify, Disney+, etc.) son marcas de sus titulares; NØVIX no
declara afiliación oficial con ellas.
