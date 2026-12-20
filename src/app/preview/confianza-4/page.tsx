import type { Metadata } from "next";
import { TrustCuatroPreview } from "@/components/preview/TrustCuatroPreview";

export const metadata: Metadata = {
  title: "Confianza NØVIX — 4 ideas",
  description: "Cuatro mejoras para la franja de confianza del home de NØVIX.",
  robots: { index: false, follow: false },
};

export default function ConfianzaCuatroPage() {
  return <TrustCuatroPreview />;
}
