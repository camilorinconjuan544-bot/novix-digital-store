import type { Metadata } from "next";
import { ComoColorLabPreview } from "@/components/preview/labs/ComoColorLabPreview";

export const metadata: Metadata = {
  title: "Cómo funciona · 4 colores — NØVIX",
  robots: { index: false, follow: false },
};

export default function ComoColorLabPage() {
  return <ComoColorLabPreview />;
}
