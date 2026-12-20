import type { Metadata } from "next";
import { CatalogoCompactaPreview } from "@/components/preview/CatalogoCompactaPreview";

export const metadata: Metadata = {
  title: "Catálogo Compacta 2.0 — NØVIX",
  description: "Versión compacta del catálogo con filtros, animaciones y personalidad de marca.",
  robots: { index: false, follow: false },
};

export default function CatalogoCompactaPage() {
  return <CatalogoCompactaPreview />;
}
