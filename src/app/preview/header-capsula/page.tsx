import type { Metadata } from "next";
import { HeaderCapsulaPreview } from "@/components/preview/HeaderCapsulaPreview";

export const metadata: Metadata = {
  title: "Cápsula NØVIX — 4 mejoras",
  description: "Cuatro mejoras de la cabecera Cápsula para NØVIX Digital Store.",
  robots: { index: false, follow: false },
};

export default function HeaderCapsulaPage() {
  return <HeaderCapsulaPreview />;
}
