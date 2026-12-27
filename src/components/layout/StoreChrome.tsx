"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function StoreChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPreview = pathname.startsWith("/preview");
  if (pathname.startsWith("/admin") || isPreview || pathname === "/") return null;
  return <>{children}</>;
}
