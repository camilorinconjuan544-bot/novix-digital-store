import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./estilos.css";
import "./ronda2.css";

export const metadata: Metadata = {
  title: "NØVIX — direcciones estéticas",
  robots: { index: false, follow: false },
};

export default function EstilosLayout({ children }: { children: ReactNode }) {
  return children;
}
