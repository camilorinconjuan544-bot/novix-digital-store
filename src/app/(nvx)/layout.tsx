import type { Viewport } from "next";
import "../preview/editorial/editorial.css";
import "../preview/nvx/nvx.css";

export const viewport: Viewport = {
  themeColor: "#F3EAD8",
  colorScheme: "light",
};

export default function NvxHomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
