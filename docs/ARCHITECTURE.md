# Arquitectura — NØVIX DIGITAL STORE

Documento técnico del sistema: modelo de datos, flujos, decisiones y límites conocidos.

---

## 1. Visión general

Aplicación Next.js 15 con App Router. Las páginas públicas se renderizan en el servidor y consultan
la base de datos mediante servicios (`src/lib/services`). Las interacciones de compra son del lado
cliente (carrito, checkout) y terminan en una API que **recalcula todo en el servidor**. El panel
administrativo usa Server Actions protegidas.

```
Cliente (RSC + componentes cliente)
   │  fetch / Server Actions
   ▼
API Routes  ──►  Servicios (reglas de negocio)  ──►  Prisma  ──►  PostgreSQL
   ▲                    │
   └── Zod, rate limit, HMAC, sesión
```

Principios:

1. **El servidor es la fuente de verdad.** Precios, descuentos, disponibilidad y totales se calculan
   de nuevo al crear el pedido; lo que envía el navegador solo aporta slugs y cantidades.
2. **Historial inmutable.** `OrderItem` guarda copia de nombre, modalidad, duración y precio unitario.
3. **Sin cobros automáticos.** El sitio genera un pedido y un folio; el pago se coordina por WhatsApp
   y se valida manualmente. El webhook existe para cuando se conecte una pasarela real.
4. **Sin datos sensibles de clientes.** Nunca se solicitan contraseñas de plataformas ni se
   almacenan credenciales de terceros.

---

## 2. Modelo de datos

| Modelo | Campos clave | Notas |
| --- | --- | --- |
| `Category` | `slug`, `name`, `accent`, `art`, `sortOrder` | 4 categorías: streaming, música, anime, digital. |
| `Product` | `slug`, `price` (centavos), `comparePrice`, `availability`, `modality`, `duration`, `conditions`, `priceVerified`, `active` | `priceVerified = false` muestra la etiqueta `REF`. |
| `Combo` | `productSlugs` (JSON), `discountPercent`, `startsAt`, `endsAt`, `active` | El ahorro se recalcula con precios vigentes. |
| `Order` | `code` (`NVX-XXXXXX`), datos de contacto, `status`, `subtotal`, `discount`, `comboSlug`, `total` | Estados en `src/lib/services/orders.ts`. |
| `OrderItem` | `name`, `slug`, `modality`, `duration`, `unitPrice`, `quantity`, `lineTotal` | Snapshot histórico. |
| `OrderEvent` | `status`, `actor`, `note` | Bitácora visible en el seguimiento. |
| `Admin` | `email`, `passwordHash`, `role` | Contraseñas con bcrypt (coste 12). |
| `Session` | `id` (hash del token), `adminId`, `expiresAt`, `userAgent` | El token en claro solo vive en la cookie. |
| `AuditLog` | `actor`, `action`, `entity`, `entityId`, `detail` | Operaciones administrativas y de webhook. |
| `Customer` | `email` único, nombre, teléfono, totales | Agrupa pedidos para el panel de clientes. |
| `SiteEvent` | `type`, `path`, `productSlug`, `value`, `meta` | Analítica de primera parte. |

Los precios se guardan como enteros en centavos para evitar errores de coma flotante.

---

## 3. Flujo de compra

```
/producto/[slug]
  └─ ProductPurchase  ──► CartProvider (localStorage)
        └─ /checkout (CheckoutClient)
              └─ POST /api/orders
                    ├─ assertSameOrigin
                    ├─ rateLimit (8 pedidos / 10 min / IP)
                    ├─ checkoutSchema (Zod)
                    ├─ createOrder()
                    │    ├─ valida productos activos y disponibles
                    │    ├─ recalcula subtotal con precios de BD
                    │    ├─ resolveComboDiscount() si viene comboSlug
                    │    ├─ genera folio único
                    │    └─ transacción: Order + OrderItem + OrderEvent + SiteEvent
                    └─ 201 { code }
                          └─ /pedido/[code]  (instrucciones + WhatsApp)
```

### Estados y transiciones

| Estado | Permitido desde | Siguiente |
| --- | --- | --- |
| `pending` | creación | `awaiting_payment`, `cancelled` |
| `awaiting_payment` | `pending` | `paid`, `cancelled` |
| `paid` | `awaiting_payment` | `processing`, `cancelled` |
| `processing` | `paid` | `delivered`, `cancelled` |
| `delivered` | `processing` | — (terminal) |
| `cancelled` | `pending`, `awaiting_payment`, `paid`, `processing` | — (terminal) |

`updateOrderStatus()` valida la transición, actualiza el pedido y agrega un `OrderEvent`. El panel
usa esa misma función: no existe una vía alternativa para cambiar estados.

### Descuento de combos

`resolveComboDiscount(comboSlug, items)`:

1. El combo debe existir, estar activo y dentro de su ventana de fechas.
2. El carrito debe contener **todos** los productos del combo.
3. El descuento se calcula sobre una unidad por producto del combo (las cantidades extra no
   amplifican el ahorro) con `comboPrice()`.
4. Si algo no se cumple, el pedido se crea sin descuento (nunca se rechaza por eso).

---

## 4. Autenticación y autorización

- `createSession()` genera 32 bytes aleatorios, guarda `sha256(token)` como `Session.id` y envía el
  token en la cookie `novix_session` (`httpOnly`, `sameSite=lax`, `secure` en producción, 7 días).
- `getSession()` lee la cookie, busca la sesión vigente y devuelve el administrador.
- `requireSession()` se ejecuta en el layout del panel y en cada Server Action; el middleware solo
  evita renderizar el panel sin cookie.
- Logout elimina la fila de `Session`, limpia la cookie y registra el evento en `AuditLog`.

Defensa en profundidad: middleware + guarda de layout + validación en la acción.

---

## 5. API

| Endpoint | Método | Controles |
| --- | --- | --- |
| `/api/orders` | POST | Mismo origen, rate limit por IP, Zod, recálculo de precios. |
| `/api/events` | POST | Mismo origen, rate limit 60/min, esquema Zod; responde 204 siempre. |
| `/api/og` | GET | `ImageResponse` con título/descripción; cacheado por CDN. |
| `/api/webhooks/payments` | POST | HMAC SHA-256 (`x-signature-256`, `stripe-signature` o `x-signature`), comparación en tiempo constante, monto comparado con `order.total`, registro en `AuditLog`. Sin secreto → `503`. |

Respuestas de error uniformes (`{ ok: false, error }`) mediante `src/lib/http.ts`.

---

## 6. Sistema de diseño

- Tokens de color en `src/app/globals.css` (`--void`, `--neon`, `--electric`, `--acid`, `--bone`,
  `--graphite`) y utilidades propias: `.display` (Anton), `.mono`, `.chamfer-sm`, `.hairline-grid`,
  `.container-nx`, `.no-scrollbar`.
- Tipografía autoalojada: Anton (títulos), Manrope (texto), JetBrains Mono (etiquetas técnicas).
- Marca: `Logo` (isotipo + wordmark), `Mascot` (7 poses en SVG original: principal, control,
  audífonos, promo, soporte, carga y campaña) y `AbstractArt` (arte generativo por motivo:
  stream, wave, sun, grid, orb, stack…). Todo es vectorial: sin imágenes genéricas de terceros.
- Movimiento: `Reveal` y Framer Motion con `useReducedMotion()`; ninguna animación bloquea lectura.
- Componentes reutilizables en `src/components/ui` (Button, Badge, Price, Skeleton, Marquee,
  SectionHeading, PageSkeleton).

---

## 7. Rendimiento y SEO

- Server Components por defecto; los componentes cliente se limitan a carrito, checkout, filtros y
  animaciones.
- `next/font/local` con `display: swap`; sin peticiones a dominios de fuentes.
- Imágenes sociales generadas al vuelo; no se cargan imágenes pesadas en la tienda (todo SVG/CSS).
- Metadatos por página, `openGraph`, `twitter`, canonical, `sitemap.xml` y `robots.txt` dinámicos.
- Datos estructurados `Organization` + `WebSite` en el layout, `Product` en las fichas y `FAQPage`
  en preguntas frecuentes.
- Skeleton loaders (`PageSkeleton`, `Skeleton`) y estados vacíos en catálogo, pedidos y panel.

---

## 8. Límites conocidos y siguientes pasos

1. **Rate limit en memoria**: válido para una instancia. Con varias réplicas, mover a Redis/Upstash.
2. **PostgreSQL único**: desarrollo, pruebas y producción usan el mismo motor; la suite trabaja en el esquema `test`.
3. **Webhook de pagos**: implementado el contrato genérico; adaptar el mapeo de eventos al proveedor
   elegido (Stripe, Mercado Pago, Conekta…).
4. **Analítica propia**: suficiente para el panel; si se requiere atribución avanzada, añadir un
   proveedor externo con consentimiento.
5. **Correo transaccional**: hoy el folio se muestra en pantalla y se comparte por WhatsApp; un
   proveedor de correo puede añadirse sin cambiar el modelo.
6. **Precios de referencia**: el catálogo sembrado debe revisarse y marcarse como verificado antes de
   operar comercialmente.
