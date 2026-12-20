import type { Metadata } from "next";
import { HeaderLabPreview } from "@/components/preview/labs/HeaderLabPreview";

export const metadata: Metadata = {
  title: "Cabecera · 4 ideas — NØVIX",
  robots: { index: false, follow: false },
};

export default function HeaderLabPage() {
  return <HeaderLabPreview />;
}
