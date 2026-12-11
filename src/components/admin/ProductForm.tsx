"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveProductAction, type ActionState } from "@/app/admin/actions";


const MOTIFS = ["grid", "scan", "orb", "prism", "signal", "tower", "wave", "ink", "circuit", "stream"];
const AVAILABILITY = [
  { value: "available", label: "Disponible" },
  { value: "limited", label: "Cupo limitado" },
  { value: "on_request", label: "Bajo pedido" },
  { value: "sold_out", label: "Agotado" },
];

type ProductDefaults = {
  id?: string;
  slug?: string;
  name?: string;
  categoryId?: string;
  tagline?: string;
  description?: string;
  modality?: string;
  duration?: string;
  conditions?: string;
  price?: number;
  comparePrice?: number | null;
  availability?: string;
  badge?: string | null;
  accent?: string;
  art?: string;
  featured?: boolean;
  active?: boolean;
  priceVerified?: boolean;
  sortOrder?: number;
};

function Field({
  label,
  children,
  hint,
  className,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[0.62rem] text-bone/25">{hint}</span>}
    </label>
  );
}

const inputClass =
  "chamfer-sm h-10 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";

export function ProductForm({
  categories,
  product,
}: {
  categories: { id: string; name: string }[];
  product?: ProductDefaults;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveProductAction, null);

  return (
    <form action={action} className="space-y-6">
      {product?.id && <input type="hidden" name="id" value={product.id} />}

      <section className="border border-line bg-[#0A0810] p-5">
        <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-bone/50">
          Identidad del producto
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Nombre *">
            <input name="name" defaultValue={product?.name} required className={inputClass} />
          </Field>
          <Field label="Slug *" hint="URL: /producto/slug">
            <input
              name="slug"
              defaultValue={product?.slug}
              required
              pattern="[a-z0-9-]+"
              className={inputClass}
            />
          </Field>
          <Field label="Categoría *">
            <select name="categoryId" defaultValue={product?.categoryId} required className={inputClass}>
              <option value="">Selecciona…</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Insignia" hint="Ej. Más vendido, Nuevo">
            <input name="badge" defaultValue={product?.badge ?? ""} maxLength={30} className={inputClass} />
          </Field>
          <Field label="Descripción corta *" className="md:col-span-2">
            <input name="tagline" defaultValue={product?.tagline} required maxLength={140} className={inputClass} />
          </Field>
          <Field label="Descripción completa *" className="md:col-span-2">
            <textarea
              name="description"
              defaultValue={product?.description}
              required
              rows={4}
              className="w-full border border-line bg-void px-3 py-2.5 text-sm outline-none transition focus:border-acid/60"
            />
          </Field>
        </div>
      </section>

      <section className="border border-line bg-[#0A0810] p-5">
        <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-bone/50">
          Condiciones comerciales
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Modalidad *" hint="Solo modalidades autorizadas por el proveedor">
            <input name="modality" defaultValue={product?.modality} required className={inputClass} />
          </Field>
          <Field label="Duración *">
            <input name="duration" defaultValue={product?.duration} required className={inputClass} />
          </Field>
          <Field label="Precio (COP) *">
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              defaultValue={product?.price !== undefined ? (product.price / 100).toFixed(2) : ""}
              required
              className={inputClass}
            />
          </Field>
          <Field label="Precio anterior (COP)" hint="Opcional. Se muestra tachado.">
            <input
              name="comparePrice"
              type="number"
              min="0"
              step="0.01"
              defaultValue={
                product?.comparePrice ? (product.comparePrice / 100).toFixed(2) : ""
              }
              className={inputClass}
            />
          </Field>
          <Field label="Disponibilidad *">
            <select name="availability" defaultValue={product?.availability ?? "available"} className={inputClass}>
              {AVAILABILITY.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Orden" hint="Menor número aparece primero">
            <input name="sortOrder" type="number" min="0" defaultValue={product?.sortOrder ?? 0} className={inputClass} />
          </Field>
          <Field label="Condiciones de uso *" className="md:col-span-2">
            <textarea
              name="conditions"
              defaultValue={product?.conditions}
              required
              rows={4}
              className="w-full border border-line bg-void px-3 py-2.5 text-sm outline-none transition focus:border-acid/60"
            />
          </Field>
        </div>
      </section>

      <section className="border border-line bg-[#0A0810] p-5">
        <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-bone/50">
          Presentación visual
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Motivo gráfico">
            <select name="art" defaultValue={product?.art ?? "orb"} className={inputClass}>
              {MOTIFS.map((motif) => (
                <option key={motif} value={motif}>
                  {motif}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Color de acento">
            <input
              name="accent"
              type="color"
              defaultValue={product?.accent ?? "#A020F0"}
              className="h-10 w-full border border-line bg-void px-1"
            />
          </Field>
          <div className="flex flex-col justify-end gap-2 pb-1">
            <label className="flex items-center gap-2 text-[0.75rem] text-bone/60">
              <input type="checkbox" name="featured" defaultChecked={product?.featured} className="h-4 w-4 accent-[#B7FF00]" />
              Destacado en inicio
            </label>
            <label className="flex items-center gap-2 text-[0.75rem] text-bone/60">
              <input type="checkbox" name="active" defaultChecked={product?.active ?? true} className="h-4 w-4 accent-[#B7FF00]" />
              Publicado
            </label>
            <label className="flex items-center gap-2 text-[0.75rem] text-bone/60">
              <input type="checkbox" name="priceVerified" defaultChecked={product?.priceVerified} className="h-4 w-4 accent-[#B7FF00]" />
              Precio verificado
            </label>
          </div>
        </div>
      </section>

      {state && (
        <p
          role="status"
          className={`border px-3 py-2 text-[0.75rem] ${
            state.ok
              ? "border-acid/40 bg-acid/10 text-acid"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {state.message}
        </p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="chamfer-sm flex h-11 items-center gap-2 bg-acid px-6 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-void transition hover:bg-[#c8ff2e] disabled:opacity-60"
        >
          {pending ? "Guardando…" : product?.id ? "Guardar cambios" : "Crear producto"}
        </button>
        <Link
          href="/admin/productos"
          className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone/40 transition hover:text-bone"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
