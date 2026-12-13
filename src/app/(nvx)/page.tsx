import type { Metadata } from "next";
import { NvxExperience } from "@/components/nvx/NvxExperience";
import { NvxShell } from "@/components/nvx/NvxShell";

export const metadata: Metadata = {
  title: "Señal humana",
  description:
    "Streaming, música y anime con activación asistida, pago validado y seguimiento por WhatsApp. Elige tu plan y sintoniza tu señal.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <NvxShell>
      <NvxExperience />
    </NvxShell>
  );
}
