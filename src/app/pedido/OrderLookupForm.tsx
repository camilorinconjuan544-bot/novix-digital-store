"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";

export function OrderLookupForm() {
  const router = useRouter();
  const [code, setCode] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = code.trim().toUpperCase();
    if (clean) router.push(`/pedido/${encodeURIComponent(clean)}`);
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-2 sm:flex-row">
      <input
        value={code}
        onChange={(event) => setCode(event.target.value)}
        placeholder="Tu folio (ej. NX-8F2K)"
        aria-label="Folio del pedido"
        className="h-12 min-w-0 flex-1 border border-line bg-void px-4 font-mono text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-electric/60"
      />
      <button
        type="submit"
        className="chamfer-sm inline-flex h-12 items-center justify-center gap-2 bg-electric px-6 font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#6d28d9]"
      >
        Consultar
        <Icon name="arrowRight" size={16} />
      </button>
    </form>
  );
}
