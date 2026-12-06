# Despliegue — NØVIX DIGITAL STORE

Guía para llevar la tienda a producción con datos reales. Nada de esto se simula en el código: son
pasos operativos que debe ejecutar el negocio.

---

## 1. Antes de publicar (obligatorio)

- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` con el número real de WhatsApp Business.
- [ ] `NEXT_PUBLIC_SITE_URL` con el dominio final (`https://...`, sin barra final).
- [ ] `NEXT_PUBLIC_CONTACT_EMAIL` con el correo atendido por el equipo.
- [ ] Revisar **cada precio** en `/admin/productos` y marcar “precio verificado”. Mientras no se
      marque, la tienda muestra la etiqueta `REF` y el checkout aclara que el monto se confirma
      antes de pagar.
- [ ] Revisar modalidades, duraciones y condiciones de cada producto según lo que cada plataforma
      permita comercialmente.
- [ ] Reemplazar los datos de contacto/demo del seed por los reales.
- [ ] Revisión legal de `/terminos` y `/privacidad` (responsable, domicilio, derechos ARCO).
- [ ] Definir cuentas SPEI y proceso de referencias OXXO que se envían por WhatsApp.
- [ ] Cambiar la contraseña del administrador inicial (`SEED_ADMIN_PASSWORD` solo aplica al seed).

---

## 2. Base de datos

### Desarrollo (por defecto)

```bash
DATABASE_URL="file:./dev.db"
npm run db:push
npm run db:seed
```

### Producción con PostgreSQL

1. Crear la base y el usuario con permisos mínimos.
2. Cambiar el provider en `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. Generar y aplicar migraciones:

```bash
npx prisma migrate dev --name init   # en local, crea prisma/migrations
npx prisma migrate deploy            # en el servidor de producción
npm run db:seed                      # solo la primera vez
```

4. Configurar respaldos automáticos diarios y probar una restauración.

> Los modelos usan `String` para estados y disponibilidad (compatibles con ambos motores). No hay
> tipos específicos de PostgreSQL, por lo que la migración no requiere cambios de esquema.

---

## 3. Variables de entorno en producción

| Variable | Ejemplo | Nota |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://user:pass@host:5432/novix` | Usar SSL. |
| `NEXT_PUBLIC_SITE_URL` | `https://novix.store` | Afecta canonical, sitemap y OG. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `5215512345678` | Solo dígitos. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hola@novix.store` | Público. |
| `SEED_ADMIN_*` | — | Solo para el seed inicial; no se usan en runtime. |
| `PAYMENT_WEBHOOK_SECRET` | cadena aleatoria larga | Vacío = webhook deshabilitado (503). |

No hay claves privadas en el cliente: todas las `NEXT_PUBLIC_*` son datos públicos por diseño.

---

## 4. Build y ejecución

```bash
npm ci
npm run build        # prisma generate + next build
npm start            # puerto 12000
```

Recomendaciones:

- Ejecutar detrás de un proxy con TLS (Nginx, Caddy, Vercel, Fly.io, Railway…).
- Mantener `NODE_ENV=production` para que la cookie de sesión se marque `secure`.
- Un solo proceso Node con `next start`, o plataforma serverless con Prisma acelerado.
- Healthcheck: `GET /` y `GET /robots.txt` deben responder `200`.

---

## 5. Verificación posterior al despliegue

```bash
BASE_URL=https://novix.store npm run smoke
```

Debe reportar 24/24 comprobaciones correctas (rutas públicas, 404, redirección de `/admin`,
sitemap, robots, OG y rechazo de webhooks sin firma).

Además, revisar manualmente:

1. Flujo completo: producto → carrito → checkout → folio → `/pedido/[code]`.
2. Los enlaces `wa.me` abren WhatsApp con el mensaje correcto.
3. El panel permite crear/editar producto, cambiar estado de un pedido y ver analíticas.
4. Cerrar sesión y confirmar que `/admin` redirige a `/admin/login`.
5. Lighthouse móvil: rendimiento y accesibilidad sin regresiones graves.

---

## 6. Webhook de pagos (opcional)

Contrato implementado en `src/app/api/webhooks/payments/route.ts`:

```
POST /api/webhooks/payments
Headers: x-signature-256: sha256=<hmac_hex>
Body:    { "type": "payment.succeeded", "data": { "orderCode": "NVX-XXXXXX", "amount": 30624 } }
```

- Firma: HMAC SHA-256 del **cuerpo crudo** con `PAYMENT_WEBHOOK_SECRET`.
- El monto se compara con `order.total`; si no coincide, se registra `payment.amount_mismatch` en
  `AuditLog` y no se marca como pagado.
- Si el proveedor usa otro formato, adaptar el parseo y la cabecera de firma en esa ruta.
- Configurar el endpoint en el proveedor y rotar el secreto si se compromete.

---

## 7. Operación diaria

| Tarea | Dónde |
| --- | --- |
| Revisar pedidos pendientes | `/admin/pedidos` → filtro “Pendiente”. |
| Confirmar pago y avanzar estado | Detalle del pedido → “Actualizar estado”. |
| Enviar datos de pago | WhatsApp del cliente, plantilla “Confirmar pago”. |
| Ajustar precios o disponibilidad | `/admin/productos`. |
| Activar o pausar combos | `/admin/promociones`. |
| Revisar conversión y ticket promedio | `/admin/analiticas`. |
| Auditar operaciones | Tabla `AuditLog` (accesible desde la base de datos). |

---

## 8. Respaldos y recuperación

- Respaldo diario de la base (`pg_dump` o snapshot del proveedor).
- Conservar al menos 14 días de historial.
- Probar la restauración en un entorno de staging antes de necesitarla.
- Los archivos de la aplicación no contienen datos de clientes: todo vive en la base.
