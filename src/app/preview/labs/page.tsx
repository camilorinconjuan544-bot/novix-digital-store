import type { Metadata } from "next";
import { LabsPreview } from "@/components/preview/labs/LabsPreview";

export const metadata: Metadata = {
  title: "Laboratorio · Motion + affectUI + Remotion",
  robots: { index: false, follow: false },
};

export default function LabsPreviewPage() {
  return <LabsPreview />;
}
