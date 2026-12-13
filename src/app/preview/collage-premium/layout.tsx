import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import "../editorial/editorial.css";
import "../nvx/nvx.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-editorial", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Collage premium",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0A09",
  colorScheme: "dark",
};

export default function PremiumCollageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ed min-h-screen`}
      style={{ background: "#0B0A09", color: "#F3EAD8" }}
    >
      {children}
    </div>
  );
}
