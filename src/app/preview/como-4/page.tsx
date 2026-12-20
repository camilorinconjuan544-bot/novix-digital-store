import type { Metadata } from "next";
import { ComoCuatroPreview } from "@/components/preview/ComoCuatroPreview";

export const metadata: Metadata = {
  title: "4 ideas · Cómo funciona",
  robots: { index: false, follow: false },
};

export default function ComoCuatroPreviewPage() {
  return <ComoCuatroPreview />;
}
