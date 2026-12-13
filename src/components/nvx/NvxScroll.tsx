"use client";

import { useRef, type ReactNode } from "react";
import { PreviewLock } from "@/components/preview-a/PreviewLock";
import { CursorDot } from "./CursorDot";
import { ScrollProgress } from "./ScrollProgress";

export function NvxScroll({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="nvx-grain relative h-full overflow-y-auto overscroll-contain bg-[#F3EAD8]"
    >
      <PreviewLock />
      <ScrollProgress container={ref} />
      <CursorDot />
      <div className="relative z-[2]">
        {header}
        {children}
        {footer}
      </div>
    </div>
  );
}
