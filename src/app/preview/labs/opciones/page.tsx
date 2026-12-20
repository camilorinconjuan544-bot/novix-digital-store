import type { Metadata } from "next";
import { OptionsPreview } from "@/components/preview/labs/OptionsPreview";

export const metadata: Metadata = {
  title: "4 opciones · Motion + affectUI + Remotion",
  robots: { index: false, follow: false },
};

export default function OptionsPreviewPage() {
  return <OptionsPreview />;
}
