import { WHATSAPP_NUMBER } from "./constants";
import { formatMoney } from "./money";

export type WhatsAppContext = {
  product?: {
    name: string;
    slug: string;
    price: number;
    modality: string;
    duration: string;
    quantity?: number;
  };
  orderCode?: string;
  total?: number;
};

const TEMPLATES = {
  product: (ctx: WhatsAppContext) =>
    `Hola NØVIX, estoy interesado en ${ctx.product?.name} (${ctx.product?.modality}, ${ctx.product?.duration}). Precio publicado: ${formatMoney(ctx.product?.price ?? 0)}. Quiero conocer disponibilidad y condiciones.\n\nRef: ${ctx.product?.slug}`,
  order: (ctx: WhatsAppContext) =>
    `Hola NØVIX, acabo de generar el pedido ${ctx.orderCode} por ${formatMoney(ctx.total ?? 0)}. Quiero confirmar los datos de pago.`,
  payment: (ctx: WhatsAppContext) =>
    `Hola NØVIX, ya realicé el pago del pedido ${ctx.orderCode}. Adjunto mi comprobante para validación.`,
  support: (ctx: WhatsAppContext) =>
    `Hola NØVIX, necesito soporte con ${ctx.orderCode ? `el pedido ${ctx.orderCode}` : "una compra"}. ¿Me pueden ayudar?`,
  tracking: (ctx: WhatsAppContext) =>
    `Hola NØVIX, quiero dar seguimiento al pedido ${ctx.orderCode}. ¿Cuál es el estado actual?`,
} as const;

export type WhatsAppTemplate = keyof typeof TEMPLATES;

export function buildWhatsAppMessage(template: WhatsAppTemplate, ctx: WhatsAppContext = {}): string {
  return TEMPLATES[template](ctx);
}

export function whatsappLink(template: WhatsAppTemplate, ctx: WhatsAppContext = {}): string {
  const text = buildWhatsAppMessage(template, ctx);
  const number = WHATSAPP_NUMBER;
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function isWhatsAppConfigured(): boolean {
  return WHATSAPP_NUMBER.length >= 10;
}

function formatPhone(value: string): string {
  if (value.length === 13) return `+${value.slice(0, 2)} ${value.slice(2, 5)} ${value.slice(5, 9)} ${value.slice(9)}`;
  if (value.length === 12) return `+${value.slice(0, 2)} ${value.slice(2, 4)} ${value.slice(4, 8)} ${value.slice(8)}`;
  return `+${value}`;
}

export const WHATSAPP_DISPLAY = formatPhone(WHATSAPP_NUMBER);
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@novix.store";
