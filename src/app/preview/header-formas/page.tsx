import type { Metadata } from "next";
import { HeaderFormasPreview } from "@/components/preview/HeaderFormasPreview";

export const metadata: Metadata = {
  title: "Cabeceras NØVIX — 4 formas",
  description: "Cuatro propuestas de cabecera para NØVIX Digital Store.",
  robots: { index: false, follow: false },
};

export default function HeaderFormasPage() {
  return <HeaderFormasPreview />;
}
