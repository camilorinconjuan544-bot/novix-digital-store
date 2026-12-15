import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#E6E8EE",
  colorScheme: "light",
};

export default function NvxHomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
