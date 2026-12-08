import type { Metadata } from "next";
import { CategoryPage, categoryMetadata } from "@/components/shop/CategoryPage";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return categoryMetadata("digital");
}

export default function Page() {
  return <CategoryPage slug="digital" />;
}
