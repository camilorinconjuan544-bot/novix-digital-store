import type { Metadata } from "next";
import { AdminLoginCuatroPreview } from "@/components/preview/AdminLoginCuatroPreview";

export const metadata: Metadata = {
  title: "4 ideas · Login admin",
  robots: { index: false, follow: false },
};

export default function AdminLoginCuatroPreviewPage() {
  return <AdminLoginCuatroPreview />;
}
