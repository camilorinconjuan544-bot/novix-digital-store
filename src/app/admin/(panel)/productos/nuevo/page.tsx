import Link from "next/link";
import { ProductForm } from "@/components/admin/ProductForm";
import { Icon } from "@/components/ui/Icon";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/admin/productos" className="text-bone/40 transition hover:text-bone" aria-label="Volver">
          <Icon name="arrowRight" size={16} className="rotate-180" />
        </Link>
        <div>
          <span className="eyebrow text-acid">Catálogo</span>
          <h1 className="display mt-1 text-3xl text-bone">Nuevo producto</h1>
        </div>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
