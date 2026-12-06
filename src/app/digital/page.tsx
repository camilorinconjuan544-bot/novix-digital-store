import type { Metadata } from "next";
import { CategoryPage, categoryMetadata } from "@/components/shop/CategoryPage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return categoryMetadata("digital");
}

export default function Page() {
  return <CategoryPage slug="digital" />;
}
