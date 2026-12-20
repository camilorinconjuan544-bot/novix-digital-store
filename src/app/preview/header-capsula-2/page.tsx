import type { Metadata } from "next";
import { HeaderCapsulaV2Preview } from "@/components/preview/HeaderCapsulaV2Preview";

export const metadata: Metadata = {
  title: "Cápsula NØVIX 2.0 — 4 ideas",
  description: "Cuatro nuevas direcciones de cabecera tipo cápsula para NØVIX Digital Store.",
  robots: { index: false, follow: false },
};

export default function HeaderCapsulaV2Page() {
  return <HeaderCapsulaV2Preview />;
}
