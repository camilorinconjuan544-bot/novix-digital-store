import type { Availability, OrderStatus, PaymentMethod } from "./types";

export const STORE_NAME = "NØVIX DIGITAL STORE";
export const SLOGAN = "TU ENTRETENIMIENTO. SIN LÍMITES.";

export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@novix.store";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:12000";

export const NAV_LINKS = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/streaming", label: "Streaming" },
  { href: "/musica", label: "Música" },
  { href: "/anime", label: "Anime" },
  { href: "/digital", label: "Digital" },
  { href: "/combos", label: "Combos" },
];

export const SECONDARY_LINKS = [
  { href: "/faq", label: "Preguntas frecuentes" },
  { href: "/contacto", label: "Contacto y soporte" },
  { href: "/terminos", label: "Términos y condiciones" },
  { href: "/privacidad", label: "Política de privacidad" },
];

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: "Disponible",
  limited: "Cupo limitado",
  on_request: "Bajo pedido",
  sold_out: "Agotado",
};

export const AVAILABILITY_TONE: Record<Availability, string> = {
  available: "text-acid",
  limited: "text-electric",
  on_request: "text-bone/70",
  sold_out: "text-bone/40",
};

export const ORDER_STATUSES: {
  value: OrderStatus;
  label: string;
  description: string;
  tone: string;
}[] = [
  { value: "pending", label: "Pendiente", description: "Pedido recibido, sin confirmar.", tone: "text-bone/70" },
  { value: "awaiting_payment", label: "Esperando pago", description: "Instrucciones de pago enviadas.", tone: "text-electric" },
  { value: "paid", label: "Pago confirmado", description: "Pago validado por el equipo.", tone: "text-acid" },
  { value: "processing", label: "En procesamiento", description: "Activación en curso.", tone: "text-neon" },
  { value: "delivered", label: "Entregado", description: "Servicio activado y entregado.", tone: "text-acid" },
  { value: "cancelled", label: "Cancelado", description: "Pedido cancelado.", tone: "text-bone/40" },
];

export const ORDER_STATUS_MAP = Object.fromEntries(
  ORDER_STATUSES.map((status) => [status.value, status]),
) as Record<OrderStatus, (typeof ORDER_STATUSES)[number]>;

export const PAYMENT_METHODS: {
  value: PaymentMethod;
  label: string;
  description: string;
  note: string;
}[] = [
  {
    value: "transfer",
    label: "Transferencia Bancolombia",
    description: "Recibes los datos bancarios al confirmar el pedido.",
    note: "El pedido queda en espera hasta validar el pago.",
  },
  {
    value: "oxxo",
    label: "Nequi o Daviplata",
    description: "Te enviamos el número y el monto por WhatsApp.",
    note: "Envías el comprobante para validar el pago.",
  },
  {
    value: "whatsapp",
    label: "Coordinar por WhatsApp",
    description: "Un asesor confirma el método disponible.",
    note: "No se cobra nada en el sitio.",
  },
];

export const PAYMENT_METHOD_MAP = Object.fromEntries(
  PAYMENT_METHODS.map((method) => [method.value, method]),
) as Record<PaymentMethod, (typeof PAYMENT_METHODS)[number]>;
