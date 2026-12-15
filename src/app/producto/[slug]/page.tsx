import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BrandArt } from "@/components/brand/BrandArt";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { ProductViewTracker } from "@/components/analytics/ProductViewTracker";
import { ProductCard } from "@/components/shop/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/ui/Price";
import { AVAILABILITY_LABEL, SITE_URL, STORE_NAME } from "@/lib/constants";
import { discountPercent } from "@/lib/money";
import { getProduct, getRelatedProducts } from "@/lib/services/catalog";

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

import { OG_IMAGE_VERSION } from "@/lib/og-image";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Servicio no encontrado" };
  return {
    title: `${product.name} — ${product.modality}`,
    description: `${product.tagline} ${product.description}`.slice(0, 158),
    alternates: { canonical: `/producto/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${STORE_NAME}`,
      description: product.tagline,
      url: `${SITE_URL}/producto/${product.slug}`,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(product.name)}&subtitle=${encodeURIComponent(product.category.name)}&v=${OG_IMAGE_VERSION}`,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const discount = discountPercent(product.price, product.comparePrice);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: STORE_NAME },
    category: product.category.name,
    url: `${SITE_URL}/producto/${product.slug}`,
    offers: {
      "@type": "Offer",
      price: (product.price / 100).toFixed(2),
      priceCurrency: product.currency,
      availability:
        product.availability === "sold_out"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: `${SITE_URL}/producto/${product.slug}`,
      seller: { "@type": "Organization", name: STORE_NAME },
    },
  };

  return (
    <>
      <ProductViewTracker slug={product.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="border-b border-line">
        <div className="container-nx flex flex-wrap items-center gap-2 py-4 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35">
          <Link href="/" className="transition hover:text-bone">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/catalogo" className="transition hover:text-bone">
            Catálogo
          </Link>
          <span>/</span>
          <Link href={`/${product.category.slug}`} className="transition hover:text-bone">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-bone/70">{product.name}</span>
        </div>
      </div>

      <section className="container-nx grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-14">
        <div>
          <div className="relative overflow-hidden border border-line">
            <div className="aspect-[4/3]">
              <BrandArt slug={product.slug} name={product.name} accent={product.accent} categorySlug={product.category.slug} style="caratula" />
            </div>
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {product.badge && <Badge tone="acid">{product.badge}</Badge>}
              {discount !== null && <Badge tone="neon">-{discount}% vs. anterior</Badge>}
            </div>
            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-void/80 px-2.5 py-1.5 backdrop-blur">
              <span
                className={`h-1.5 w-1.5 ${
                  product.availability === "available"
                    ? "bg-acid"
                    : product.availability === "limited"
                      ? "bg-electric"
                      : product.availability === "sold_out"
                        ? "bg-red-500"
                        : "bg-bone/50"
                }`}
              />
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/75">
                {AVAILABILITY_LABEL[product.availability]}
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {[
              { label: "Categoría", value: product.category.name },
              { label: "Modalidad", value: product.modality },
              { label: "Duración", value: product.duration },
              { label: "Moneda", value: product.currency },
            ].map((item) => (
              <div key={item.label} className="bg-surface px-3 py-3">
                <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-bone/30">
                  {item.label}
                </p>
                <p className="mt-1 text-[0.78rem] text-bone/80">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <Icon name="shield" size={16} className="text-electric" />
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/70">
                Condiciones de uso
              </h2>
            </div>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-bone/55">{product.conditions}</p>
            <p className="mt-3 text-[0.72rem] leading-relaxed text-bone/30">
              Servicio sujeto a los términos del proveedor. La disponibilidad se confirma antes de
              cualquier pago.
            </p>
          </div>
        </div>

        <div className="lg:pt-4">
          <span className="eyebrow" style={{ color: product.accent }}>
            {product.category.name} · {product.modality}
          </span>
          <h1 className="display mt-3 text-[clamp(2.4rem,5.4vw,4rem)] text-bone">{product.name}</h1>
          <p className="mt-2 text-base text-bone/60">{product.tagline}</p>

          <div className="mt-6 border-y border-line py-5">
            <Price
              cents={product.price}
              compareAt={product.comparePrice}
              verified={product.priceVerified}
              size="lg"
            />
            {!product.priceVerified && (
              <p className="mt-2 font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.12em] text-bone/30">
                Precio de referencia · se confirma por WhatsApp antes de pagar
              </p>
            )}
          </div>

          <p className="mt-5 text-[0.9rem] leading-relaxed text-bone/60">{product.description}</p>

          <div className="mt-6">
            <ProductPurchase product={product} />
          </div>

          <div className="mt-6 flex items-start gap-3 border border-line/70 bg-bone/[0.02] p-4">
            <Icon name="info" size={15} className="mt-0.5 shrink-0 text-bone/40" />
            <p className="text-[0.72rem] leading-relaxed text-bone/40">
              {STORE_NAME} no está afiliado a {product.name}. Las marcas pertenecen a sus titulares.
              No almacenamos contraseñas ni ofrecemos accesos compartidos no autorizados.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface">
          <div className="container-nx py-14">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <span className="eyebrow text-acid">También te puede servir</span>
                <h2 className="display mt-3 text-3xl text-bone">Completa tu setup</h2>
              </div>
              <Link
                href="/catalogo"
                className="hidden items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-bone/50 transition hover:text-acid sm:flex"
              >
                Ver catálogo
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
