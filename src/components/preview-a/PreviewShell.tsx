import type { ReactNode } from "react";
import { PreviewHeader } from "./PreviewHeader";
import { PreviewFooter } from "./PreviewFooter";
import { PreviewLock } from "./PreviewLock";

export function PreviewShell({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto overscroll-contain bg-[#0A0A0C] text-[#F2EFE8]">
      <PreviewLock />
      <PreviewHeader />
      {children}
      <PreviewFooter />
    </div>
  );
}
