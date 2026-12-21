import type { Metadata } from "next";
import { LogoRoundFourteenPreview } from "@/components/preview/labs/LogoRoundFourteenPreview";

export const metadata: Metadata = {
  title: "Logos 14 · La mascota es el logo — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoRoundFourteenPage() {
  return <LogoRoundFourteenPreview />;
}
