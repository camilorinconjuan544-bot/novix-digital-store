"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/components/shop/CartProvider";
import { BrandArt } from "@/components/brand/BrandArt";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { Icon } from "@/components/ui/Icon";
import { PAYMENT_METHODS } from "@/lib/constants";
import { formatMoney } from "@/lib/money";
import { track } from "@/lib/track";
import type { PaymentMethod } from "@/lib/types";

type Errors = { message: string; field?: string | null } | null;

const FIELDS = [
  { name: "customerName", label: "Nombre completo", type: "text", placeholder: "Nombre y apellido", autoComplete: "name" },
  { name: "customerEmail", label: "Correo electrónico", type: "email", placeholder: "tu@correo.com", autoComplete: "email" },
  { name: "customerPhone", label: "WhatsApp", type: "tel", placeholder: "300 123 4567", autoComplete: "tel" },
] as const;

export function CheckoutClient() {
  const router = useRouter();
  const { items, totals, combo, hydrated, clear } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("transfer");
  const [values, setValues] = useState({ customerName: "", customerEmail: "", customerPhone: "", notes: "", company: "" });
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<Errors>(null);

  // Una clave por intento de compra: si la red falla y el usuario reintenta, el
  // servidor devuelve el mismo pedido en lugar de crear un duplicado.
  const [idempotencyKey] = useState(() => {
    const stored = typeof window !== "undefined" ? window.sessionStorage.getItem("novix_checkout_key") : null;
    if (stored) return stored;
    const generated = crypto.randomUUID().replace(/-/g, "");
    if (typeof window !== "undefined") window.sessionStorage.setItem("novix_checkout_key", generated);
    return generated;
  });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (values.company) return; // honeypot: bots rellenan campos ocultos
    if (!accepted) {
      setError({ message: "Debes aceptar los términos y la política de privacidad." });
      return;
    }
    if (items.length === 0) {
      setError({ message: "Tu carrito está vacío." });
      return;
    }

    setSubmitting(true);
    track("checkout_start", { value: totals.total });
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
        body: JSON.stringify({
          customerName: values.customerName,
          customerEmail: values.customerEmail,
          customerPhone: values.customerPhone,
          notes: values.notes,
          paymentMethod,
          comboSlug: combo?.slug ?? "",
          items: items.map((item) => ({ slug: item.slug, quantity: item.quantity })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError({ message: data.error ?? "No pudimos generar el pedido.", field: data.field });
        setSubmitting(false);
        return;
      }
      window.sessionStorage.removeItem("novix_checkout_key");
      clear();
      router.push(`/pedido/${data.order.code}?nuevo=1`);
    } catch {
      setError({ message: "Error de conexión. Revisa tu red e intenta de nuevo." });
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="container-nx py-20">
        <div className="mx-auto h-40 max-w-md animate-pulse border border-line bg-surface" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-nx flex flex-col items-center gap-6 py-20 text-center">
        <MascotSignal className="h-56 w-auto opacity-95" label="NØVA, mascota de NØVIX" />
        <div>
          <h1 className="display text-4xl text-bone">Tu carrito está vacío</h1>
          <p className="mt-3 max-w-md text-sm text-bone/50">
            Agrega un servicio del catálogo o arma un combo para continuar con el pedido.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/catalogo"
            className="chamfer-sm flex h-12 items-center gap-2 bg-electric px-6 font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#6d28d9]"
          >
            Explorar catálogo
            <Icon name="arrowRight" size={15} />
          </Link>
          <Link
            href="/combos"
            className="chamfer-sm flex h-12 items-center gap-2 border border-bone/20 px-6 font-semibold uppercase tracking-[0.14em] text-bone/80"
          >
            Ver combos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="container-nx grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-14">
      <div className="space-y-8">
        <section>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center bg-electric font-mono text-xs font-bold text-white">
              1
            </span>
            <h2 className="font-display text-xl uppercase tracking-wide text-bone">Tus datos</h2>
          </div>
          <p className="mb-4 text-[0.78rem] text-bone/40">
            No necesitas crear una cuenta. Usamos estos datos solo para procesar y dar seguimiento al
            pedido.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {FIELDS.map((field) => (
              <label key={field.name} className={field.name === "customerName" ? "sm:col-span-2" : ""}>
                <span className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45">
                  {field.label} *
                </span>
                <input
                  type={field.type}
                  name={field.name}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
                  required
                  className={`chamfer-sm h-11 w-full border bg-void px-3 text-sm outline-none transition focus:border-electric/70 ${
                    error?.field === field.name ? "border-red-500/70" : "border-line"
                  }`}
                />
              </label>
            ))}
            <label className="sm:col-span-2">
              <span className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45">
                Notas del pedido (opcional)
              </span>
              <textarea
                name="notes"
                rows={3}
                maxLength={500}
                placeholder="Correo de la cuenta a activar, horario de contacto, dudas…"
                value={values.notes}
                onChange={(event) => setValues((current) => ({ ...current, notes: event.target.value }))}
                className="w-full border border-line bg-void px-3 py-2.5 text-sm outline-none transition focus:border-electric/70"
              />
              <span className="mt-1 block text-[0.62rem] text-bone/25">
                Nunca compartas contraseñas por este medio.
              </span>
            </label>
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={values.company}
              onChange={(event) => setValues((current) => ({ ...current, company: event.target.value }))}
              className="hidden"
            />
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center bg-electric font-mono text-xs font-bold text-white">
              2
            </span>
            <h2 className="font-display text-xl uppercase tracking-wide text-bone">Método de pago</h2>
          </div>
          <div className="grid gap-3">
            {PAYMENT_METHODS.map((method) => {
              const active = paymentMethod === method.value;
              return (
                <label
                  key={method.value}
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition ${
                    active ? "border-electric bg-electric/[0.06]" : "border-line hover:border-bone/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={active}
                    onChange={() => setPaymentMethod(method.value)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                      active ? "border-electric bg-electric" : "border-bone/30"
                    }`}
                  >
                    {active && <Icon name="check" size={11} className="text-white" />}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-bone">{method.label}</span>
                    <span className="mt-0.5 block text-[0.75rem] text-bone/45">{method.description}</span>
                    <span className="mt-1 block font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
                      {method.note}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-3 flex items-start gap-2 text-[0.7rem] leading-relaxed text-bone/30">
            <Icon name="info" size={13} className="mt-0.5 shrink-0" />
            Este sitio no procesa cobros automáticos. El equipo NØVIX confirma el monto y los datos de
            pago antes de cualquier transferencia.
          </p>
        </section>

        <label className="flex items-start gap-3 border border-line p-4">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-acid"
            required
          />
          <span className="text-[0.78rem] leading-relaxed text-bone/55">
            Acepto los{" "}
            <Link href="/terminos" className="text-bone underline decoration-acid/50 underline-offset-4">
              términos y condiciones
            </Link>{" "}
            y la{" "}
            <Link href="/privacidad" className="text-bone underline decoration-acid/50 underline-offset-4">
              política de privacidad
            </Link>
            .
          </span>
        </label>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="border border-line bg-surface">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-lg uppercase tracking-wide text-bone">Resumen</h2>
          </div>
          <ul className="divide-y divide-line">
            {items.map((item) => (
              <li key={item.slug} className="flex items-center gap-3 px-5 py-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden border border-line">
                  <BrandArt slug={item.slug} name={item.name} accent={item.accent} style="caratula" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-bone">{item.name}</p>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/35">
                    {item.quantity} × {formatMoney(item.price)}
                  </p>
                </div>
                <span className="font-mono text-xs text-bone/70">
                  {formatMoney(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-line px-5 py-4">
            <div className="flex justify-between text-sm text-bone/55">
              <span>Subtotal</span>
              <span className="font-mono">{formatMoney(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-sm text-acid">
                <span>{combo?.name ?? "Combo"}</span>
                <span className="font-mono">−{formatMoney(totals.discount)}</span>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/50">
                Total
              </span>
              <span className="font-mono text-2xl font-bold text-acid">{formatMoney(totals.total)}</span>
            </div>
            <p className="text-[0.66rem] leading-relaxed text-bone/30">
              Monto calculado con precios de referencia. El total final se confirma antes del pago.
            </p>
          </div>
          <div className="border-t border-line p-5">
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="mb-3 border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] text-red-300"
              >
                {error.message}
              </motion.p>
            )}
            <button
              type="submit"
              disabled={submitting || !accepted}
              className="chamfer-sm flex h-14 w-full items-center justify-center gap-2.5 bg-electric font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? "Generando pedido…" : "Confirmar pedido"}
              {!submitting && <Icon name="arrowRight" size={16} />}
            </button>
            <p className="mt-3 text-center font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/25">
              {accepted ? "Recibirás un folio para dar seguimiento" : "Acepta los términos para confirmar"}
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
