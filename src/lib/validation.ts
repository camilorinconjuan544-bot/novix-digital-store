import { z } from "zod";

const phoneRegex = /^[+0-9\s()-]{8,20}$/;

export const checkoutSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(3, "Escribe tu nombre completo")
    .max(80, "El nombre es demasiado largo"),
  customerEmail: z.string().trim().toLowerCase().email("Correo electrónico inválido").max(120),
  customerPhone: z
    .string()
    .trim()
    .regex(phoneRegex, "Teléfono inválido (incluye indicativo, 8 a 20 caracteres)")
    .transform((value) => value.replace(/[^\d+]/g, "")),
  paymentMethod: z.enum(["transfer", "oxxo", "whatsapp"]),
  notes: z.string().trim().max(500, "Máximo 500 caracteres").optional().or(z.literal("")),
  comboSlug: z.string().trim().max(60).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        slug: z.string().trim().min(1).max(80),
        quantity: z.number().int().min(1).max(5),
      }),
    )
    .min(1, "El carrito está vacío")
    .max(20, "Demasiados artículos en un pedido"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Correo inválido"),
  password: z.string().min(1, "Escribe tu contraseña").max(200),
  otp: z.string().trim().max(20).optional().default(""),
});

export const newPasswordSchema = z
  .string()
  .min(10, "La contraseña debe tener al menos 10 caracteres")
  .max(100, "Máximo 100 caracteres");

export const productSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug muy corto")
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Solo minúsculas, números y guiones"),
  name: z.string().trim().min(2, "Nombre requerido").max(80),
  categoryId: z.string().trim().min(1, "Selecciona una categoría"),
  tagline: z.string().trim().min(4, "Escribe una descripción corta").max(140),
  description: z.string().trim().min(20, "Describe el producto (mínimo 20 caracteres)").max(1200),
  modality: z.string().trim().min(3, "Indica la modalidad").max(80),
  duration: z.string().trim().min(2, "Indica la duración").max(60),
  conditions: z.string().trim().min(20, "Escribe las condiciones de uso").max(1200),
  price: z.number().int().min(0, "El precio no puede ser negativo").max(10_000_000),
  comparePrice: z.number().int().min(0).max(10_000_000).nullable().optional(),
  availability: z.enum(["available", "limited", "on_request", "sold_out"]),
  badge: z.string().trim().max(30).optional().or(z.literal("")),
  accent: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Color hexadecimal inválido"),
  art: z.string().trim().min(2).max(20),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
  priceVerified: z.boolean().optional(),
  sortOrder: z.number().int().min(0).max(999).optional(),
});

const optionalDateString = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || !Number.isNaN(new Date(value).getTime()), {
    message: "Fecha inválida",
  });

export const comboSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .min(2)
      .max(60)
      .regex(/^[a-z0-9-]+$/, "Solo minúsculas, números y guiones"),
    name: z.string().trim().min(2).max(60),
    tagline: z.string().trim().min(4).max(140),
    description: z.string().trim().min(20).max(1200),
    productSlugs: z.array(z.string().trim().min(1)).min(2, "Un combo requiere al menos 2 productos").max(6),
    discountPercent: z.number().int().min(0).max(60),
    startsAt: optionalDateString,
    endsAt: optionalDateString,
    active: z.boolean().optional(),
    accent: z
      .string()
      .trim()
      .regex(/^#[0-9a-fA-F]{6}$/)
      .optional(),
    art: z.string().trim().max(20).optional(),
  })
  .refine(
    (combo) =>
      !combo.startsAt || !combo.endsAt || new Date(combo.startsAt) <= new Date(combo.endsAt),
    { message: "La fecha de fin debe ser posterior a la de inicio", path: ["endsAt"] },
  );

export const orderStatusSchema = z.object({
  status: z.enum(["pending", "awaiting_payment", "paid", "processing", "delivered", "cancelled"]),
  note: z.string().trim().max(300).optional(),
});

export const eventSchema = z.object({
  event: z.enum([
    "page_view",
    "product_view",
    "add_to_cart",
    "checkout_start",
    "whatsapp_click",
    "order_created",
  ]),
  path: z.string().trim().max(200).optional(),
  productSlug: z.string().trim().max(80).optional(),
  value: z.number().int().min(0).max(100_000_000).optional(),
  source: z.string().trim().max(40).optional(),
});

export const paymentWebhookSchema = z.object({
  orderCode: z.string().trim().min(3).max(40),
  status: z.enum(["paid", "cancelled"]),
  amount: z.number().int().min(0),
  reference: z.string().trim().max(120).optional(),
  provider: z.string().trim().max(40).optional(),
});
