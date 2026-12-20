import type { Metadata } from "next";
import { OptionsV2Preview } from "@/components/preview/labs/OptionsV2Preview";

export const metadata: Metadata = {
  title: "4 direcciones · Motion + affectUI + Remotion",
  robots: { index: false, follow: false },
};

export default function OptionsPreviewPage() {
  return <OptionsV2Preview />;
}
