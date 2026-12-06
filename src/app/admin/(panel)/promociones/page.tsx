import Link from "next/link";
import { ComboForm } from "@/components/admin/ComboForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { Icon } from "@/components/ui/Icon";
import { deleteComboAction } from "@/app/admin/actions";
import { formatMoney } from "@/lib/money";
import { getCombos } from "@/lib/services/combos";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPromosPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [combos, products] = await Promise.all([
    getCombos({ includeInactive: true }),
    prisma.product.findMany({ select: { slug: true, name: true, price: true, active: true }, orderBy: { sortOrder: "asc" } }),
  ]);
  const editing = edit ? combos.find((combo) => combo.slug === edit) : undefined;

  return (
    <div className="space-y-5">
      <div>
        <span className="eyebrow text-acid">Marketing</span>
        <h1 className="display mt-2 text-4xl text-bone">Promociones y combos</h1>
        <p className="mt-1 text-sm text-bone/40">
          {combos.length} combos configurados · el ahorro se calcula sobre los precios actuales
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <section className="space-y-3">
          {combos.map((combo) => (
            <article key={combo.id} className="border border-line bg-[#0A0810] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-xl uppercase text-bone">{combo.name}</h2>
                    <span className={`font-mono text-[0.5rem] uppercase tracking-[0.12em] ${combo.available ? "text-acid" : "text-bone/30"}`}>
                      {combo.available ? "activo" : "inactivo"}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/30">
                    {combo.discountPercent}% · {formatMoney(combo.subtotal)} → {formatMoney(combo.total)}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <Link
                    href={`/admin/promociones?edit=${combo.slug}`}
                    className="flex h-8 w-8 items-center justify-center border border-line text-bone/50 transition hover:border-acid/50 hover:text-acid"
                    aria-label={`Editar ${combo.name}`}
                  >
                    <Icon name="edit" size={13} />
                  </Link>
                  <ConfirmSubmit
                    action={deleteComboAction}
                    fields={{ id: combo.id }}
                    message={`¿Eliminar el combo ${combo.name}?`}
                    className="flex h-8 w-8 items-center justify-center border border-line text-bone/40 transition hover:border-red-500/50 hover:text-red-300"
                  >
                    <Icon name="trash" size={13} />
                  </ConfirmSubmit>
                </div>
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {combo.products.map((product) => (
                  <li key={product.slug} className="border border-line px-2 py-0.5 font-mono text-[0.52rem] uppercase tracking-[0.08em] text-bone/40">
                    {product.name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/50">
              {editing ? `Editar ${editing.name}` : "Nuevo combo"}
            </h2>
            {editing && (
              <Link href="/admin/promociones" className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/40 hover:text-bone">
                Cancelar edición
              </Link>
            )}
          </div>
          <ComboForm
            products={products}
            combo={
              editing
                ? {
                    id: editing.id,
                    slug: editing.slug,
                    name: editing.name,
                    tagline: editing.tagline,
                    description: editing.description,
                    productSlugs: editing.products.map((product) => product.slug),
                    discountPercent: editing.discountPercent,
                    startsAt: editing.startsAt,
                    endsAt: editing.endsAt,
                    active: editing.available,
                    accent: editing.accent,
                    art: editing.art,
                  }
                : undefined
            }
          />
        </section>
      </div>
    </div>
  );
}
