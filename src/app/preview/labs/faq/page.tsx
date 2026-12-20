import type { Metadata } from "next";
import { FaqPreview } from "@/components/preview/labs/FaqPreview";

export const metadata: Metadata = {
  title: "FAQ · 4 mejoras — NØVIX",
  robots: { index: false, follow: false },
};

export default function FaqPreviewPage() {
  return <FaqPreview />;
}
