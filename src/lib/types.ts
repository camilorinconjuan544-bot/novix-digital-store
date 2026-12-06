export type Availability = "available" | "limited" | "on_request" | "sold_out";

export type ProductView = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  modality: string;
  duration: string;
  conditions: string;
  price: number;
  comparePrice: number | null;
  currency: string;
  availability: Availability;
  badge: string | null;
  accent: string;
  art: string;
  featured: boolean;
  priceVerified: boolean;
  category: { slug: string; name: string };
};

export type CategoryView = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  art: string;
  productCount?: number;
};

export type ComboView = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  art: string;
  discountPercent: number;
  startsAt: string | null;
  endsAt: string | null;
  products: ProductView[];
  subtotal: number;
  total: number;
  savings: number;
  available: boolean;
};

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  quantity: number;
  modality: string;
  duration: string;
  accent: string;
  art: string;
  priceVerified: boolean;
  categoryName: string;
};

export type CartTotals = {
  subtotal: number;
  discount: number;
  total: number;
  count: number;
};

export type OrderStatus =
  | "pending"
  | "awaiting_payment"
  | "paid"
  | "processing"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "transfer" | "oxxo" | "whatsapp";
