import type { Metadata } from "next";
import { AccionesIslaPreview } from "@/components/preview/AccionesIslaPreview";

export const metadata: Metadata = {
  title: "Acciones Isla NØVIX — 4 mejoras",
  description: "Cuatro mejoras para el bloque de señal, WhatsApp y carrito de la cabecera Isla.",
  robots: { index: false, follow: false },
};

export default function AccionesIslaPage() {
  return <AccionesIslaPreview />;
}
