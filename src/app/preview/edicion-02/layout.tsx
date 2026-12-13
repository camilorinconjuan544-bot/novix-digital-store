import type { Metadata } from "next";
import "../editorial/editorial.css";
import "../nvx/nvx.css";

export const metadata: Metadata = {
  title: "NØVIX — Edición 02",
  description: "Una sola página: señal humana, planes, activación asistida y seguimiento.",
  robots: { index: false, follow: false },
};

export default function EdicionDosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
