import type { Metadata } from "next";
import { AdminTvPreview } from "@/components/preview/AdminTvPreview";

export const metadata: Metadata = {
  title: "Admin NØVIX TV — prototipo",
  robots: { index: false, follow: false },
};

export default function AdminTvPreviewPage() {
  return <AdminTvPreview />;
}
