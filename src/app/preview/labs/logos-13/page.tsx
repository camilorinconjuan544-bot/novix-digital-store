import type { Metadata } from "next";
import { LogoRoundThirteenPreview } from "@/components/preview/labs/LogoRoundThirteenPreview";

export const metadata: Metadata = {
  title: "Logos 13 · Solo tipografía — NØVIX",
  robots: { index: false, follow: false },
};

export default function LogoRoundThirteenPage() {
  return <LogoRoundThirteenPreview />;
}
