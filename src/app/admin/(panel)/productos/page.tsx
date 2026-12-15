import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { deleteProductAction, toggleProductAction, verifyPriceAction } from "@/app/admin/actions";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { formatMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ creado?: string }>;
}) {
  const { creado } = await searchParams;
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: [{ active: "desc" }, { sortOrder: "asc" }],
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow text-acid">Catálogo</span>
          <h1 className="display mt-2 text-4xl text-bone">Productos</h1>
          <p className="mt-1 text-sm text-bone/40">
            {products.filter((p) => p.active).length} publicados · {products.length} en total
          </p>
        </div>
        <Link
          href="/admin/productos/nuevo"
          className="chamfer-sm flex h-10 items-center gap-2 bg-acid px-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone"
        >
          <Icon name="plus" size={14} />
          Nuevo producto
        </Link>
      </div>

      {creado === "1" && (
        <p className="border border-acid/40 bg-acid/10 px-3 py-2 text-[0.75rem] text-acid">
          Producto creado correctamente.
        </p>
      )}

      <div className="overflow-x-auto border border-line bg-surface">
        <table className="w-full min-w-[880px] text-left">
          <thead>
            <tr className="border-b border-line font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/30">
              <th className="px-4 py-3">Producto</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio</th>
              <th className="px-4 py-3">Disponibilidad</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((product) => (
              <tr key={product.id} className="align-middle">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-14 shrink-0 overflow-hidden border border-line">
                      <BrandArt slug={product.slug} name={product.name} accent={product.accent} categorySlug={product.category.slug} style="caratula" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm text-bone">{product.name}</p>
                      <p className="truncate font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/25">
                        /{product.slug}
                        {product.featured ? " · destacado" : ""}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-bone/50">
                  {product.category.name}
                </td>
                <td className="px-4 py-3">
                  <p className="font-mono text-[0.72rem] text-bone/80">{formatMoney(product.price)}</p>
                  {product.priceVerified ? (
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-acid/70">
                      verificado
                    </span>
                  ) : (
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-electric/80">
                      referencia
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={product.availability === "available" ? "acid" : product.availability === "sold_out" ? "danger" : "neutral"}>
                    {AVAILABILITY_LABEL[product.availability as keyof typeof AVAILABILITY_LABEL]}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] ${
                      product.active ? "text-acid" : "text-bone/30"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 ${product.active ? "bg-acid" : "bg-bone/25"}`} />
                    {product.active ? "Publicado" : "Oculto"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      href={`/admin/productos/${product.id}`}
                      className="flex h-8 items-center gap-1.5 border border-line px-2.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/60 transition hover:border-acid/50 hover:text-acid"
                    >
                      <Icon name="edit" size={12} />
                      Editar
                    </Link>
                    <form action={verifyPriceAction}>
                      <input type="hidden" name="id" value={product.id} />
                      <button
                        className="flex h-8 w-8 items-center justify-center border border-line text-bone/50 transition hover:border-electric/50 hover:text-electric"
                        title={product.priceVerified ? "Marcar como referencia" : "Marcar precio verificado"}
                      >
                        <Icon name="check" size={13} />
                      </button>
                    </form>
                    <form action={toggleProductAction}>
                      <input type="hidden" name="id" value={product.id} />
                      <button
                        className="flex h-8 w-8 items-center justify-center border border-line text-bone/50 transition hover:border-neon/50 hover:text-neon"
                        title={product.active ? "Ocultar del catálogo" : "Publicar"}
                      >
                        <Icon name={product.active ? "pause" : "play"} size={13} />
                      </button>
                    </form>
                    <ConfirmSubmit
                      action={deleteProductAction}
                      fields={{ id: product.id }}
                      message={`¿Eliminar ${product.name}? Si tiene pedidos asociados solo se ocultará.`}
                      className="flex h-8 w-8 items-center justify-center border border-line text-bone/40 transition hover:border-red-500/50 hover:text-red-300"
                    >
                      <Icon name="trash" size={13} />
                    </ConfirmSubmit>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-bone/25">
        Al eliminar un producto con pedidos, se conserva el historial y el producto se oculta del
        catálogo. Los cambios se registran en el log de auditoría.
      </p>
    </div>
  );
}
