"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function StoreChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isNvxExperience = pathname === "/" || pathname.startsWith("/preview");
  if (pathname.startsWith("/admin") || isNvxExperience) return null;
  return <>{children}</>;
}
