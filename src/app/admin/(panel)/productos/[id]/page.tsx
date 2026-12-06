import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { Icon } from "@/components/ui/Icon";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!product) notFound();

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/admin/productos" className="text-bone/40 transition hover:text-bone" aria-label="Volver">
          <Icon name="arrowRight" size={16} className="rotate-180" />
        </Link>
        <div>
          <span className="eyebrow text-acid">Editar producto</span>
          <h1 className="display mt-1 text-3xl text-bone">{product.name}</h1>
        </div>
      </div>
      <ProductForm
        categories={categories}
        product={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          categoryId: product.categoryId,
          tagline: product.tagline,
          description: product.description,
          modality: product.modality,
          duration: product.duration,
          conditions: product.conditions,
          price: product.price,
          comparePrice: product.comparePrice,
          availability: product.availability,
          badge: product.badge,
          accent: product.accent,
          art: product.art,
          featured: product.featured,
          active: product.active,
          priceVerified: product.priceVerified,
          sortOrder: product.sortOrder,
        }}
      />
    </div>
  );
}
