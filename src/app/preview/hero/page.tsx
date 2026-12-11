import type { Metadata } from "next";
import { HeroPreview, type HeroVariant } from "@/components/home/HeroPreview";

export const metadata: Metadata = {
  title: "Preview del hero — NØVIX",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ v?: string }> };

const VARIANTS: HeroVariant[] = ["a", "b", "c", "d", "e"];

export default async function PreviewHeroPage({ searchParams }: Props) {
  const { v } = await searchParams;
  const variant = VARIANTS.includes(v as HeroVariant) ? (v as HeroVariant) : "a";
  return <HeroPreview variant={variant} />;
}
