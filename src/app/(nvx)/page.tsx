import type { Metadata } from "next";
import { CromoHome } from "@/components/home/CromoHome";
import { NovixTvHero } from "@/components/home/NovixTvHero";
import { getProducts } from "@/lib/services/catalog";
import type { ProductView } from "@/lib/types";

export const metadata: Metadata = {
  title: "Versión 2.0",
  description:
    "Streaming, música y anime con una interfaz nueva, activación humana, pago validado y seguimiento por WhatsApp. Elige tu plan y sintoniza tu señal.",
  alternates: { canonical: "/" },
};

export const revalidate = 300;

export default async function HomePage() {
  let products: ProductView[] = [];
  try {
    products = await getProducts({ limit: 6 });
  } catch {
    products = [];
  }

  return <CromoHome products={products} hero={<NovixTvHero products={products} />} />;
}
