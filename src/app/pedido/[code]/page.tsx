import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ORDER_STATUSES, ORDER_STATUS_MAP, PAYMENT_METHOD_MAP } from "@/lib/constants";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";
import { getOrderByCode } from "@/lib/services/orders";
import { headers } from "next/headers";
import { clientIpFromHeaders } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { maskEmail, maskPhone } from "@/lib/mask";
import type { OrderStatus, PaymentMethod } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seguimiento de pedido",
  robots: { index: false, follow: false },
};

const TIMELINE: OrderStatus[] = ["pending", "awaiting_payment", "paid", "processing", "delivered"];

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ nuevo?: string }>;
}) {
  const { code } = await params;
  const { nuevo } = await searchParams;

  const limit = await rateLimit(`pedido:${clientIpFromHeaders(await headers())}`, 30, 60 * 1000);
  if (!limit.ok) {
    return (
      <div className="container-nx max-w-3xl py-20">
        <h1 className="font-mono text-2xl font-bold text-bone">Demasiadas consultas</h1>
        <p className="mt-3 text-sm leading-relaxed text-bone/55">
          Espera un minuto antes de volver a consultar un pedido. Si necesitas ayuda inmediata,
          escríbenos por WhatsApp.
        </p>
      </div>
    );
  }
  const order = await getOrderByCode(code.toUpperCase());
  if (!order) notFound();

  const status = order.status as OrderStatus;
  const currentIndex = TIMELINE.indexOf(status);
  const cancelled = status === "cancelled";
  const method = PAYMENT_METHOD_MAP[order.paymentMethod as PaymentMethod];

  return (
    <div className="container-nx max-w-4xl py-10 md:py-14">
      {nuevo === "1" && (
        <div className="mb-8 flex items-start gap-3 border border-acid/40 bg-acid/[0.06] p-4">
          <Icon name="check" size={18} className="mt-0.5 shrink-0 text-acid" />
          <div>
            <p className="text-sm font-semibold text-bone">Pedido generado correctamente</p>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/50">
              Guarda tu folio. El equipo NØVIX revisará la disponibilidad y te contactará por WhatsApp
              para confirmar el monto y el pago.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div>
          <span className="eyebrow text-bone/35">Pedido</span>
          <h1 className="mt-2 font-mono text-3xl font-bold tracking-tight text-bone md:text-4xl">
            {order.code}
          </h1>
          <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/35">
            Creado el{" "}
            {new Intl.DateTimeFormat("es-CO", {
              dateStyle: "long",
              timeStyle: "short",
            }).format(order.createdAt)}
          </p>
        </div>
        <Badge tone={cancelled ? "danger" : status === "delivered" ? "acid" : "electric"}>
          {ORDER_STATUS_MAP[status]?.label ?? status}
        </Badge>
      </div>

      {cancelled ? (
        <div className="mt-8 border border-red-500/40 bg-red-500/[0.07] p-5">
          <p className="text-sm font-semibold text-red-300">Este pedido fue cancelado</p>
          <p className="mt-1 text-[0.8rem] text-bone/45">
            Si tienes dudas o quieres retomarlo, escríbenos por WhatsApp con tu folio.
          </p>
        </div>
      ) : (
        <ol className="mt-8 grid grid-cols-5 gap-1.5 sm:gap-3">
          {TIMELINE.map((step, index) => {
            const done = index <= currentIndex;
            const active = index === currentIndex;
            return (
              <li key={step} className="relative">
                <div
                  className={`h-1 w-full ${done ? "bg-acid" : "bg-line"} ${active ? "shadow-[0_0_16px_rgba(244,114,182,0.5)]" : ""}`}
                />
                <p
                  className={`mt-2 font-mono text-[0.45rem] uppercase leading-tight tracking-[0.08em] sm:text-[0.55rem] sm:leading-relaxed sm:tracking-[0.1em] ${
                    done ? "text-bone/80" : "text-bone/25"
                  }`}
                >
                  {ORDER_STATUS_MAP[step].label}
                </p>
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-8 grid items-start gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <section className="border border-line bg-surface">
          <div className="border-b border-line px-5 py-3">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Servicios del pedido
            </h2>
          </div>
          <ul className="divide-y divide-line">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-4 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-bone">{item.name}</p>
                  <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/35">
                    {item.modality} · {item.duration} · {item.quantity} ×
                  </p>
                </div>
                <span className="font-mono text-sm text-bone/70">{formatMoney(item.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-line px-5 py-4">
            <div className="flex justify-between text-sm text-bone/50">
              <span>Subtotal</span>
              <span className="font-mono">{formatMoney(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-sm text-acid">
                <span>Descuento combo{order.comboSlug ? ` · ${order.comboSlug.toUpperCase()}` : ""}</span>
                <span className="font-mono">−{formatMoney(order.discount)}</span>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/50">
                Total
              </span>
              <span className="font-mono text-2xl font-bold text-acid">{formatMoney(order.total)}</span>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="border border-line bg-surface p-5">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Pago
            </h2>
            <p className="mt-3 text-sm text-bone">{method?.label ?? order.paymentMethod}</p>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/45">
              {order.paymentMethod === "transfer" &&
                "Solicita los datos bancarios por WhatsApp con tu folio. El pedido se marca como pagado cuando el equipo valida la transferencia."}
              {order.paymentMethod === "oxxo" &&
                "El equipo envía la referencia de depósito por WhatsApp. Conserva tu comprobante."}
              {order.paymentMethod === "whatsapp" &&
                "Coordina el método de pago directamente con el equipo por WhatsApp."}
            </p>
            <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
              No se realizó ningún cobro automático en el sitio
            </p>
          </div>

          <div className="border border-line bg-surface p-5">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Contacto
            </h2>
            <dl className="mt-3 space-y-2 text-[0.8rem]">
              <div className="flex justify-between gap-3">
                <dt className="text-bone/35">Nombre</dt>
                <dd className="text-right text-bone/80">{order.customerName}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-bone/35">Correo</dt>
                <dd className="truncate text-right text-bone/80">{maskEmail(order.customerEmail)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-bone/35">WhatsApp</dt>
                <dd className="text-right text-bone/80">{maskPhone(order.customerPhone)}</dd>
              </div>
            </dl>
            <p className="mt-3 font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.1em] text-bone/25">
              Por privacidad mostramos los datos de contacto de forma parcial
            </p>
          </div>

          <a
            href={whatsappLink("payment", { orderCode: order.code, total: order.total })}
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer-sm flex h-12 w-full items-center justify-center gap-2.5 bg-electric font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#6d28d9]"
          >
            <Icon name="whatsapp" size={17} />
            Confirmar pago
          </a>
          <a
            href={whatsappLink("tracking", { orderCode: order.code })}
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer-sm flex h-12 w-full items-center justify-center gap-2.5 border border-bone/20 font-semibold uppercase tracking-[0.14em] text-bone/80 transition hover:border-electric/60 hover:text-electric"
          >
            <Icon name="headset" size={17} />
            Seguimiento
          </a>
        </aside>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/50">
          Historial
        </h2>
        <ul className="mt-3 space-y-2">
          {order.events.map((event) => (
            <li key={event.id} className="flex items-start gap-3 text-[0.78rem] text-bone/50">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-acid/70" />
              <span>
                <span className="text-bone/80">
                  {ORDER_STATUS_MAP[event.status as OrderStatus]?.label ?? event.status}
                </span>
                {event.note ? ` — ${event.note}` : ""}
                <span className="ml-2 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
                  {new Intl.DateTimeFormat("es-CO", { dateStyle: "short", timeStyle: "short" }).format(
                    event.createdAt,
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/catalogo"
          className="chamfer-sm flex h-11 items-center gap-2 border border-bone/20 px-5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone/70 transition hover:border-electric/60 hover:text-electric"
        >
          Seguir explorando
          <Icon name="arrowRight" size={14} />
        </Link>
        <Link
          href="/faq"
          className="chamfer-sm flex h-11 items-center gap-2 border border-line px-5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone/45 transition hover:text-bone"
        >
          Preguntas frecuentes
        </Link>
      </div>

      <p className="mt-8 font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-bone/20">
        Los estados disponibles son: {ORDER_STATUSES.map((item) => item.label).join(" · ")}. El equipo
        actualiza el estado desde el panel administrativo.
      </p>
    </div>
  );
}
