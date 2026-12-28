import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav, WhatsAppFab } from "@/components/layout/MobileNav";
import { CartProvider } from "@/components/shop/CartProvider";
import { CartDrawer, CartToast } from "@/components/shop/CartDrawer";
import { StoreChrome } from "@/components/layout/StoreChrome";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { SITE_URL, SLOGAN, STORE_NAME } from "@/lib/constants";

import { OG_IMAGE_VERSION } from "@/lib/og-image";

const ICON_VERSION = "3";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${STORE_NAME} — ${SLOGAN}`,
    template: `%s — ${STORE_NAME}`,
  },
  description:
    "NØVIX DIGITAL STORE: catálogo de entretenimiento digital con streaming, música, anime y herramientas digitales. Precios claros, atención personalizada y compra sin registro obligatorio.",
  applicationName: STORE_NAME,
  keywords: [
    "entretenimiento digital",
    "plataformas de streaming",
    "suscripciones digitales",
    "catálogo de entretenimiento",
    "servicios digitales",
    "NØVIX",
  ],
  authors: [{ name: STORE_NAME }],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: `/icon.svg?v=${ICON_VERSION}`, type: "image/svg+xml" },
      { url: `/favicon.ico?v=${ICON_VERSION}`, sizes: "any" },
      { url: `/icons/icon-192.png?v=${ICON_VERSION}`, sizes: "192x192", type: "image/png" },
      { url: `/icons/icon-512.png?v=${ICON_VERSION}`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `/apple-icon.png?v=${ICON_VERSION}`, sizes: "180x180", type: "image/png" }],
    shortcut: [`/favicon.ico?v=${ICON_VERSION}`],
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: STORE_NAME,
    title: `${STORE_NAME} — ${SLOGAN}`,
    description:
      "Streaming, música, anime y herramientas digitales en un solo lugar. Atención personalizada y condiciones claras.",
    images: [
      {
        url: `/api/og?v=${OG_IMAGE_VERSION}`,
        width: 1200,
        height: 630,
        alt: STORE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STORE_NAME} — ${SLOGAN}`,
    description:
      "Streaming, música, anime y herramientas digitales. Atención personalizada y condiciones claras.",
    images: [`/api/og?v=${OG_IMAGE_VERSION}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#070709",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className="grain">
      <body className="min-h-screen antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-acid focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-bone"
        >
          Saltar al contenido
        </a>
        <CartProvider>
          <PageViewTracker />
          <StoreChrome>
            <Header />
          </StoreChrome>
          <main id="contenido" className="pb-16 md:pb-0">
            {children}
          </main>
          <StoreChrome>
            <Footer />
            <MobileNav />
            <WhatsAppFab />
          </StoreChrome>
          <CartDrawer />
          <CartToast />
        </CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: STORE_NAME,
              url: SITE_URL,
              slogan: SLOGAN,
              description:
                "Tienda digital de entretenimiento: streaming, música, anime y herramientas digitales.",
              logo: `${SITE_URL}/icons/icon-512.png`,
            }),
          }}
        />
      </body>
    </html>
  );
}
