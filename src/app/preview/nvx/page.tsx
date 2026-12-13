import type { Metadata } from "next";
import { NvxShell } from "@/components/nvx/NvxShell";
import { NvxExperience } from "@/components/nvx/NvxExperience";

export const metadata: Metadata = {
  title: "NØVIX — La señal",
  robots: { index: false, follow: false },
};

export default function NvxPage() {
  return (
    <NvxShell>
      <NvxExperience />
    </NvxShell>
  );
}
