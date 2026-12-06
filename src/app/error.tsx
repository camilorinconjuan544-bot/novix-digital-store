"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error de interfaz:", error);
  }, [error]);

  return (
    <div className="container-nx flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-electric">Interferencia</p>
      <h1 className="display mt-4 text-[clamp(3rem,8vw,5.6rem)] leading-none text-bone">
        ALGO SE
        <br />
        <span className="text-electric">DESCONECTÓ.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/50">
        No pudimos cargar esta sección. Puedes intentar de nuevo o volver al catálogo.
      </p>
      {error.digest && (
        <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/20">
          Código: {error.digest}
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={reset}
          className="chamfer-sm flex h-11 items-center gap-2 bg-acid px-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-void"
        >
          <Icon name="refresh" size={14} />
          Reintentar
        </button>
        <Link href="/catalogo" className="chamfer-sm flex h-11 items-center gap-2 border border-line px-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone/70 transition hover:border-bone/40 hover:text-bone">
          Ir al catálogo
        </Link>
      </div>
    </div>
  );
}
