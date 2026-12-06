"use client";

import { useActionState } from "react";
import { saveComboAction, type ActionState } from "@/app/admin/actions";

const inputClass =
  "chamfer-sm h-10 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";

export type ComboDefaults = {
  id?: string;
  slug?: string;
  name?: string;
  tagline?: string;
  description?: string;
  productSlugs?: string[];
  discountPercent?: number;
  startsAt?: string | null;
  endsAt?: string | null;
  active?: boolean;
  accent?: string;
  art?: string;
};

function toLocalInput(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 16);
}

export function ComboForm({
  products,
  combo,
}: {
  products: { slug: string; name: string; price: number; active: boolean }[];
  combo?: ComboDefaults;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveComboAction, null);

  return (
    <form action={action} className="space-y-4 border border-line bg-[#0A0810] p-5">
      {combo?.id && <input type="hidden" name="id" value={combo.id} />}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Nombre *
          </span>
          <input name="name" defaultValue={combo?.name} required className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Slug *
          </span>
          <input name="slug" defaultValue={combo?.slug} required pattern="[a-z0-9-]+" className={inputClass} />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Gancho corto *
          </span>
          <input name="tagline" defaultValue={combo?.tagline} required maxLength={140} className={inputClass} />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Descripción y condiciones *
          </span>
          <textarea
            name="description"
            defaultValue={combo?.description}
            required
            rows={3}
            className="w-full border border-line bg-void px-3 py-2 text-sm outline-none focus:border-acid/60"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Descuento (%) *
          </span>
          <input
            name="discountPercent"
            type="number"
            min="0"
            max="60"
            defaultValue={combo?.discountPercent ?? 10}
            required
            className={inputClass}
          />
        </label>
        <div className="flex items-end gap-4 pb-1">
          <label className="flex items-center gap-2 text-[0.72rem] text-bone/60">
            <input type="checkbox" name="active" defaultChecked={combo?.active ?? true} className="h-4 w-4 accent-[#B7FF00]" />
            Activa
          </label>
          <label className="flex items-center gap-2 text-[0.72rem] text-bone/60">
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.1em]">Color</span>
            <input name="accent" type="color" defaultValue={combo?.accent ?? "#B7FF00"} className="h-8 w-10 border border-line bg-void" />
          </label>
          <label className="flex items-center gap-2 text-[0.72rem] text-bone/60">
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.1em]">Arte</span>
            <select name="art" defaultValue={combo?.art ?? "stack"} className="h-8 border border-line bg-void px-1 text-[0.65rem]">
              {["stack", "trio", "burst"].map((art) => (
                <option key={art} value={art}>
                  {art}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Inicia
          </span>
          <input
            name="startsAt"
            type="datetime-local"
            defaultValue={toLocalInput(combo?.startsAt)}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
            Termina
          </span>
          <input
            name="endsAt"
            type="datetime-local"
            defaultValue={toLocalInput(combo?.endsAt)}
            className={inputClass}
          />
        </label>
      </div>

      <fieldset>
        <legend className="mb-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-bone/45">
          Productos incluidos *
        </legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <label
              key={product.slug}
              className="flex items-center gap-2 border border-line px-3 py-2 text-[0.72rem] text-bone/65"
            >
              <input
                type="checkbox"
                name="productSlugs"
                value={product.slug}
                defaultChecked={combo?.productSlugs?.includes(product.slug)}
                className="h-3.5 w-3.5 accent-[#B7FF00]"
              />
              {product.name}
              {!product.active && <span className="text-[0.55rem] text-red-400/70">(oculto)</span>}
            </label>
          ))}
        </div>
      </fieldset>

      {state && (
        <p
          role="status"
          className={`border px-3 py-2 text-[0.72rem] ${
            state.ok ? "border-acid/40 bg-acid/10 text-acid" : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="chamfer-sm flex h-10 items-center gap-2 bg-acid px-5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-void disabled:opacity-60"
      >
        {pending ? "Guardando…" : combo?.id ? "Guardar combo" : "Crear combo"}
      </button>
    </form>
  );
}
