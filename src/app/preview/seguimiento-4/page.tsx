import type { Metadata } from "next";
import { SeguimientoCuatroPreview } from "@/components/preview/SeguimientoCuatroPreview";

export const metadata: Metadata = {
  title: "4 ideas · Seguimiento",
  robots: { index: false, follow: false },
};

export default function SeguimientoCuatroPreviewPage() {
  return <SeguimientoCuatroPreview />;
}
