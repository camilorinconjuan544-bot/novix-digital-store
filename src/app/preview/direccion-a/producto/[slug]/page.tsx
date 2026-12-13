import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewShell } from "@/components/preview-a/PreviewShell";
import { ProductMock } from "@/components/preview-a/ProductMock";
import { MOCK_PRODUCTS } from "@/components/preview-a/data";

export function generateStaticParams() {
  return MOCK_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((item) => item.slug === slug);
  return {
    title: product ? `Mockup A — ${product.name}` : "Mockup A — Producto",
    robots: { index: false, follow: false },
  };
}

export default async function ProductMockPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <PreviewShell>
      <ProductMock product={product} />
    </PreviewShell>
  );
}
