import type { MetadataRoute } from "next";
import { SLOGAN, STORE_NAME } from "@/lib/constants";

const ICON_VERSION = "3";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${STORE_NAME} — ${SLOGAN}`,
    short_name: "NØVIX",
    description:
      "Catálogo de entretenimiento digital: streaming, música, anime y herramientas digitales.",
    start_url: "/",
    display: "standalone",
    background_color: "#070709",
    theme_color: "#070709",
    lang: "es-CO",
    icons: [
      { src: `/icons/icon-192.png?v=${ICON_VERSION}`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `/icons/icon-512.png?v=${ICON_VERSION}`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `/icons/maskable-512.png?v=${ICON_VERSION}`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
