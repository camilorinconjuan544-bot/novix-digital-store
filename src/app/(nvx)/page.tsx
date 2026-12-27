import type { Metadata } from "next";
import { StreetHome } from "@/components/home/StreetHome";
import { getProducts } from "@/lib/services/catalog";
import type { ProductView } from "@/lib/types";

export const metadata: Metadata = {
  title: "Tu entretenimiento, sin límites",
  description:
    "Streaming, música, anime y herramientas digitales. Una señal limpia, pago validado y activación humana. NØVIX, tu entretenimiento sin límites.",
  alternates: { canonical: "/" },
};

export const revalidate = 300;

export default async function HomePage() {
  let products: ProductView[] = [];
  try {
    products = await getProducts({ limit: 8 });
  } catch {
    products = [];
  }

  return <StreetHome products={products} />;
}
