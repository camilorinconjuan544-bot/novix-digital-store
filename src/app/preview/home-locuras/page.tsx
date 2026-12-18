import type { Metadata } from "next";
import { HomeLocurasPreview } from "@/components/preview/HomeLocurasPreview";

export const metadata: Metadata = {
  title: "4 conceptos de home — NØVIX",
};

export default function HomeLocurasPage() {
  return <HomeLocurasPreview />;
}
