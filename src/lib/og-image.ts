import { STORE_NAME } from "./constants";

export function ogImage(title: string, subtitle: string) {
  const params = new URLSearchParams({ title, subtitle });
  return [
    {
      url: `/api/og?${params.toString()}`,
      width: 1200,
      height: 630,
      alt: `${title} — ${STORE_NAME}`,
    },
  ];
}
