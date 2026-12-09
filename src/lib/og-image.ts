import { STORE_NAME } from "./constants";

/** Cambiar al rediseñar la tarjeta: WhatsApp y Facebook cachean por URL. */
export const OG_IMAGE_VERSION = "4";

export function ogImage(title: string, subtitle: string) {
  const params = new URLSearchParams({ title, subtitle, v: OG_IMAGE_VERSION });
  return [
    {
      url: `/api/og?${params.toString()}`,
      width: 1200,
      height: 630,
      alt: `${title} — ${STORE_NAME}`,
    },
  ];
}
