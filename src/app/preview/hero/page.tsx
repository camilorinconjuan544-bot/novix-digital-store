import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";

export const metadata: Metadata = {
  title: "NØVIX — hero",
  robots: { index: false, follow: false },
};

export default function HeroPreviewPage() {
  return <Hero stats={{ products: 128, categories: 6, combos: 3 }} />;
}
