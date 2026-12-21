import type { Metadata } from "next";
import { LogoRoundElevenPreview } from "@/components/preview/labs/LogoRoundElevenPreview";

export const metadata: Metadata = {
  title: "Logos 11 · 4 mundos — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoRoundElevenPage() {
  return <LogoRoundElevenPreview />;
}
