import type { MetadataRoute } from "next";
import { SLOGAN, STORE_NAME } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${STORE_NAME} — ${SLOGAN}`,
    short_name: "NØVIX",
    description:
      "Catálogo de entretenimiento digital: streaming, música, anime y herramientas digitales.",
    start_url: "/",
    display: "standalone",
    background_color: "#08080B",
    theme_color: "#08080B",
    lang: "es-CO",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
