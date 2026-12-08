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

Tres esquemas conviven en la misma base: `dev` (tu máquina), `public` (producción) y `test`
(Vitest). Así `npm run db:reset` en local nunca puede borrar pedidos reales.
| `NEXT_PUBLIC_SITE_URL` | Sí | URL pública, usada en metadatos, sitemap y Open Graph. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Sí | Número de WhatsApp Business, solo dígitos con lada internacional. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Correo público de contacto (por defecto `hola@novix.store`). |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` / `SEED_ADMIN_NAME` | Solo seed | Administrador inicial. |
| `PAYMENT_WEBHOOK_SECRET` | No | Secreto HMAC para validar `/api/webhooks/payments`. Si está vacío, el endpoint responde `503`. |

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
| `npm run db:push` | Sincroniza el esquema de Prisma. |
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
- Rate limit en memoria para `POST /api/orders`, `POST /api/events` y el login del panel. La IP del
  cliente se toma de `x-real-ip` o del último salto de `x-forwarded-for` (`src/lib/http.ts`), el que
  fija el proxy y no puede falsificar el cliente.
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
limit, enmascarado de datos) y el flujo real de creación de pedidos contra un esquema PostgreSQL
aislado (incluye descuento de combo, productos agotados, inactivos e inexistentes y transiciones de
estado, entre ellas el paso directo de `pending` a `paid` que dispara el webhook).

Cada push a `main` y cada pull request ejecutan `.github/workflows/ci.yml`: instala dependencias,
genera Prisma, corre tipos, lint, pruebas, build de producción y el smoke test contra un PostgreSQL
17 efímero.

---

## 6. Integraciones pendientes de configurar por el negocio

Estas piezas están implementadas pero requieren datos reales; no se simulan:

1. **WhatsApp**: número real en `NEXT_PUBLIC_WHATSAPP_NUMBER`.
2. **Datos de pago**: cuentas SPEI / referencia OXXO que el equipo envía manualmente al confirmar.
3. **Pasarela de pagos** (opcional): configurar `PAYMENT_WEBHOOK_SECRET` y adaptar el payload del
   proveedor en `/api/webhooks/payments`.
4. **Verificación de precios**: revisar cada producto y activar “precio verificado” en el panel.
5. **Revisión legal** de `/terminos` y `/privacidad` por asesoría jurídica.
6. **Analítica externa** (opcional): la analítica propia ya funciona sin terceros.

---

## 7. Créditos

Marca, logotipo, personaje y sistema visual: identidad original de NØVIX DIGITAL STORE.
Las plataformas mencionadas (Netflix, Spotify, Disney+, etc.) son marcas de sus titulares; NØVIX no
declara afiliación oficial con ellas.
