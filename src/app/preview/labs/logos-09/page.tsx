import type { Metadata } from "next";
import { LogoRoundNinePreview } from "@/components/preview/labs/LogoRoundNinePreview";

export const metadata: Metadata = {
  title: "Logos 09 · 4 propuestas — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoRoundNinePage() {
  return <LogoRoundNinePreview />;
}
