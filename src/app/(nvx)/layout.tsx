import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#070709",
  colorScheme: "dark",
};

export default function NvxHomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
