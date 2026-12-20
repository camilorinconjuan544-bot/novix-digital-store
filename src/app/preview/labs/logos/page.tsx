import type { Metadata } from "next";
import { LogoUniqueLabPreview } from "@/components/preview/labs/LogoUniqueLabPreview";

export const metadata: Metadata = {
  title: "Logos · 4 propuestas — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoUniqueLabPage() {
  return <LogoUniqueLabPreview />;
}
