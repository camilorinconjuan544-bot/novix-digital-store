import type { Metadata } from "next";
import { LogoRoundTwelvePreview } from "@/components/preview/labs/LogoRoundTwelvePreview";

export const metadata: Metadata = {
  title: "Logos 12 · 4 arquetipos — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoRoundTwelvePage() {
  return <LogoRoundTwelvePreview />;
}
