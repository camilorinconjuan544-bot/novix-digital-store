import type { Metadata } from "next";
import { HeaderColorLabPreview } from "@/components/preview/labs/HeaderColorLabPreview";

export const metadata: Metadata = {
  title: "Isla de señal · 4 colores — NØVIX",
  robots: { index: false, follow: false },
};

export default function HeaderColorLabPage() {
  return <HeaderColorLabPreview />;
}
