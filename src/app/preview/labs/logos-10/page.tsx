import type { Metadata } from "next";
import { LogoRoundTenPreview } from "@/components/preview/labs/LogoRoundTenPreview";

export const metadata: Metadata = {
  title: "Logos 10 · 4 personalidades — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoRoundTenPage() {
  return <LogoRoundTenPreview />;
}
