import type { Metadata } from "next";
import { TvFormasPreview } from "@/components/preview/TvFormasPreview";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { getProducts } from "@/lib/services/catalog";
import type { ProductView } from "@/lib/types";

export const metadata: Metadata = {
  title: "NØVIX TV — 4 formas",
  robots: { index: false, follow: false },
};

export const revalidate = 300;

export default async function TvFormasPage() {
  let products: ProductView[] = [];
  try {
    products = await getProducts({ limit: 6 });
  } catch {
    products = [];
  }

  return <TvFormasPreview products={products.length ? products : FALLBACK_PRODUCTS} />;
}
