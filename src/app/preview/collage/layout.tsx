import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import "../editorial/editorial.css";
import "../nvx/nvx.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-editorial", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Collages en movimiento",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#F3EAD8",
  colorScheme: "light",
};

export default function CollageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ed min-h-screen bg-[#F3EAD8] text-[#171310]`}
    >
      {children}
    </div>
  );
}
