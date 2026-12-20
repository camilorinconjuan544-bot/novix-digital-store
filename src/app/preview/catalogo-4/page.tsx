import type { Metadata } from "next";
import { CatalogoCuatroPreview } from "@/components/preview/CatalogoCuatroPreview";

export const metadata: Metadata = {
  title: "Catálogo NØVIX — 4 mejoras",
  description: "Cuatro mejoras para la sección de catálogo de NØVIX Digital Store.",
  robots: { index: false, follow: false },
};

export default function CatalogoCuatroPage() {
  return <CatalogoCuatroPreview />;
}
