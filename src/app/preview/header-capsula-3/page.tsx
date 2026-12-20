import type { Metadata } from "next";
import { HeaderCapsulaV3Preview } from "@/components/preview/HeaderCapsulaV3Preview";

export const metadata: Metadata = {
  title: "Isla NØVIX — menos blanco",
  description: "Cuatro variantes de la cabecera Isla con menos contraste para NØVIX Digital Store.",
  robots: { index: false, follow: false },
};

export default function HeaderCapsulaV3Page() {
  return <HeaderCapsulaV3Preview />;
}
