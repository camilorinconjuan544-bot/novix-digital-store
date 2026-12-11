# Despliegue — NØVIX DIGITAL STORE

Guía para llevar la tienda a producción con datos reales. Nada de esto se simula en el código: son
pasos operativos que debe ejecutar el negocio.

---

## 1. Antes de publicar (obligatorio)

- [ ] `WHATSAPP_NUMBER` en `src/lib/constants.ts` con el número real de WhatsApp Business.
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
- [ ] Cambiar la contraseña del administrador inicial (`SEED_ADMIN_PASSWORD` solo aplica al seed;
      en producción la cuenta se crea una vez y luego se cambia desde la base o recreando el seed).

---

## 2. Base de datos (PostgreSQL)

El esquema usa PostgreSQL en todos los entornos (`prisma/schema.prisma`). No hay que cambiar el
provider para desplegar.

### Desarrollo

```bash
cp .env.example .env   # completar DATABASE_URL, DIRECT_URL y TEST_DATABASE_URL
npm run db:push        # aplica el esquema en DIRECT_URL
npm run db:seed        # catálogo, combos y administrador
```

### Supabase (lo que usa este despliegue)

1. Crear el proyecto en <https://supabase.com/dashboard> (región cercana a los usuarios).
2. Copiar las dos cadenas de conexión de **Project Settings → Database**:

   | Uso | Puerto | Notas |
   | --- | --- | --- |
   | `DATABASE_URL` (runtime) | `6543` pooler en modo transacción | Añadir `?pgbouncer=true&connection_limit=1` |
   | `DIRECT_URL` (esquema, seed, migraciones) | `5432` sesión | Necesaria para `prisma db push` |

   El usuario del pooler es `postgres.<project-ref>`; la contraseña es la que se define al crear el
   proyecto y debe ir codificada en la URL (`!` → `%21`, etc.).

3. Aplicar el esquema y sembrar:

```bash
npx prisma db push
npm run db:seed
```

4. Activar respaldos automáticos y probar una restauración.

> La suite de pruebas escribe en el esquema `test` de la misma base (variable
> `TEST_DATABASE_URL`), así que nunca toca los datos de producción. `prisma db push` recrea ese
> esquema en cada `npm test`.
>
> El desarrollo local usa el esquema `dev` de esa misma base. Producción vive en `public`. Un
> `npm run db:reset` local solo afecta `dev`.

---

## 3. Variables de entorno en producción

| Variable | Ejemplo | Nota |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://postgres.<ref>:pass@aws-0-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1` | Pooler transaccional. |
| `DIRECT_URL` | `postgresql://postgres.<ref>:pass@aws-0-<region>.pooler.supabase.com:5432/postgres` | Solo para `db push`, seed y migraciones. |
| `NEXT_PUBLIC_SITE_URL` | `https://novix.store` | Afecta canonical, sitemap y OG. |
| `WHATSAPP_NUMBER` (código) | `573223193844` | En `src/lib/constants.ts`; solo dígitos, con indicativo de Colombia (57). |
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

### Vercel (lo que usa este despliegue)

1. Importar el repositorio y definir las variables de la sección 3 con **Production** y
   **Preview**.
2. `NEXT_PUBLIC_SITE_URL` debe ser el dominio final antes del build: se incrusta en metadatos,
   sitemap y Open Graph.
3. El build ejecuta `prisma generate && next build`; el esquema no se aplica solo, se ejecuta
   `npx prisma db push` desde local o CI cuando cambie el modelo.
4. Healthcheck tras el deploy: `GET /` y `GET /robots.txt` responden `200`.

Recomendaciones generales:

- Mantener `NODE_ENV=production` para que la cookie de sesión se marque `secure`.
- En serverless, usar siempre el pooler (`6543`) y `connection_limit=1` para no agotar conexiones.
- Con un VPS: un solo proceso Node con `next start` detrás de Nginx/Caddy con TLS.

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
