import type { Metadata } from "next";
import Link from "next/link";
import { OrderLookupForm } from "./OrderLookupForm";

export const metadata: Metadata = {
  title: "Consulta tu pedido",
  description: "Consulta el estado de tu pedido NØVIX con tu folio.",
  robots: { index: false, follow: false },
};

export default function OrderLookupPage() {
  return (
    <main className="container-nx flex min-h-[60vh] max-w-xl flex-col justify-center py-16">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-acid">Seguimiento</p>
      <h1 className="display mt-3 text-4xl leading-none text-bone md:text-5xl">
        Consulta tu pedido.
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-bone/55">
        Escribe el folio que recibiste al confirmar. Verás el estado real, sin llamadas.
      </p>
      <OrderLookupForm />
      <p className="mt-3 text-[0.72rem] leading-relaxed text-bone/40">
        ¿No tienes el folio?{" "}
        <Link href="/contacto" className="text-acid hover:underline">
          Escríbenos por WhatsApp
        </Link>
        .
      </p>
    </main>
  );
}
