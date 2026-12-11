import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { saveOrderNotesAction, updateOrderStatusAction } from "@/app/admin/actions";
import { ORDER_STATUSES, ORDER_STATUS_MAP, PAYMENT_METHOD_MAP } from "@/lib/constants";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";
import { prisma } from "@/lib/prisma";
import { STATUS_TRANSITIONS } from "@/lib/services/orders";
import type { OrderStatus, PaymentMethod } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, events: { orderBy: { createdAt: "desc" } } },
  });
  if (!order) notFound();

  const status = order.status as OrderStatus;
  const nextStatuses = STATUS_TRANSITIONS[status] ?? [];
  const method = PAYMENT_METHOD_MAP[order.paymentMethod as PaymentMethod];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <Link href="/admin/pedidos" className="mt-1 text-bone/40 transition hover:text-bone" aria-label="Volver">
            <Icon name="arrowRight" size={16} className="rotate-180" />
          </Link>
          <div>
            <span className="eyebrow text-acid">Pedido</span>
            <h1 className="mt-1 font-mono text-3xl font-bold text-bone">{order.code}</h1>
            <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/30">
              {new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeStyle: "short" }).format(order.createdAt)}
            </p>
          </div>
        </div>
        <Badge tone={status === "delivered" || status === "paid" ? "acid" : status === "cancelled" ? "danger" : "electric"}>
          {ORDER_STATUS_MAP[status]?.label ?? status}
        </Badge>
      </div>

      {error && (
        <p role="alert" className="border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] text-red-300">
          {error}
        </p>
      )}

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <section className="border border-line bg-[#0A0810]">
            <div className="border-b border-line px-4 py-3">
              <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/50">Servicios</h2>
            </div>
            <ul className="divide-y divide-line">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-4 px-4 py-3">
                  <div>
                    <p className="text-sm text-bone">{item.name}</p>
                    <p className="mt-0.5 font-mono text-[0.52rem] uppercase tracking-[0.08em] text-bone/30">
                      {item.modality} · {item.duration} · {item.quantity} × {formatMoney(item.unitPrice)}
                    </p>
                  </div>
                  <span className="font-mono text-[0.72rem] text-bone/70">{formatMoney(item.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-1.5 border-t border-line px-4 py-3">
              <div className="flex justify-between text-[0.75rem] text-bone/50">
                <span>Subtotal</span>
                <span className="font-mono">{formatMoney(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[0.75rem] text-acid">
                  <span>Descuento combo{order.comboSlug ? ` · ${order.comboSlug.toUpperCase()}` : ""}</span>
                  <span className="font-mono">−{formatMoney(order.discount)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-line pt-2">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/40">Total</span>
                <span className="font-mono text-xl font-bold text-acid">{formatMoney(order.total)}</span>
              </div>
            </div>
          </section>

          {order.notes && (
            <section className="border border-line bg-[#0A0810] p-4">
              <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/50">
                Notas del cliente
              </h2>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-bone/60">{order.notes}</p>
            </section>
          )}

          <section className="border border-line bg-[#0A0810] p-4">
            <h2 className="mb-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/50">
              Cambiar estado
            </h2>
            {nextStatuses.length === 0 ? (
              <p className="text-[0.75rem] text-bone/35">
                Este pedido está en un estado final. No hay transiciones disponibles.
              </p>
            ) : (
              <form action={updateOrderStatusAction} className="space-y-3">
                <input type="hidden" name="orderId" value={order.id} />
                <div className="grid gap-2 sm:grid-cols-2">
                  {nextStatuses.map((next) => (
                    <label
                      key={next}
                      className="flex cursor-pointer items-start gap-2 border border-line p-3 transition hover:border-acid/40"
                    >
                      <input
                        type="radio"
                        name="status"
                        value={next}
                        defaultChecked={next === nextStatuses[0]}
                        className="mt-0.5 h-3.5 w-3.5 accent-[#B7FF00]"
                      />
                      <span>
                        <span className="block text-[0.78rem] text-bone/85">
                          {ORDER_STATUS_MAP[next].label}
                        </span>
                        <span className="block text-[0.62rem] text-bone/30">
                          {ORDER_STATUS_MAP[next].description}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
                <input
                  name="note"
                  maxLength={300}
                  placeholder="Nota interna (opcional, visible en el historial)"
                  className="chamfer-sm h-10 w-full border border-line bg-void px-3 text-sm outline-none focus:border-acid/60"
                />
                <button className="chamfer-sm flex h-10 items-center gap-2 bg-acid px-5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-void">
                  <Icon name="check" size={13} />
                  Actualizar estado
                </button>
              </form>
            )}
          </section>

          <section className="border border-line bg-[#0A0810] p-4">
            <h2 className="mb-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/50">
              Historial
            </h2>
            <ul className="space-y-2">
              {order.events.map((event) => (
                <li key={event.id} className="flex items-start gap-2.5 text-[0.75rem] text-bone/45">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-acid/60" />
                  <span>
                    <span className="text-bone/80">
                      {ORDER_STATUS_MAP[event.status as OrderStatus]?.label ?? event.status}
                    </span>
                    {event.note ? ` — ${event.note}` : ""}
                    <span className="ml-2 font-mono text-[0.52rem] uppercase tracking-[0.08em] text-bone/20">
                      {event.actor} ·{" "}
                      {new Intl.DateTimeFormat("es-CO", { dateStyle: "short", timeStyle: "short" }).format(event.createdAt)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-4">
          <section className="border border-line bg-[#0A0810] p-4">
            <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/50">Cliente</h2>
            <dl className="mt-3 space-y-2 text-[0.78rem]">
              <div>
                <dt className="text-bone/30">Nombre</dt>
                <dd className="text-bone/85">{order.customerName}</dd>
              </div>
              <div>
                <dt className="text-bone/30">Correo</dt>
                <dd className="break-all text-bone/85">{order.customerEmail}</dd>
              </div>
              <div>
                <dt className="text-bone/30">WhatsApp</dt>
                <dd className="text-bone/85">{order.customerPhone}</dd>
              </div>
              <div>
                <dt className="text-bone/30">Método de pago</dt>
                <dd className="text-bone/85">{method?.label ?? order.paymentMethod}</dd>
              </div>
            </dl>
            <div className="mt-4 space-y-2">
              <a
                href={whatsappLink("tracking", { orderCode: order.code })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 items-center justify-center gap-2 border border-line font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-[#25D366]/50 hover:text-[#25D366]"
              >
                <Icon name="whatsapp" size={13} />
                Escribir al cliente
              </a>
              <a
                href={`mailto:${order.customerEmail}?subject=${encodeURIComponent(`Pedido ${order.code} — NØVIX`)}`}
                className="flex h-9 items-center justify-center gap-2 border border-line font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-electric/50 hover:text-electric"
              >
                <Icon name="mail" size={13} />
                Enviar correo
              </a>
            </div>
          </section>

          <section className="border border-line bg-[#0A0810] p-4">
            <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/50">
              Notas internas
            </h2>
            <form action={saveOrderNotesAction} className="mt-3 space-y-2">
              <input type="hidden" name="orderId" value={order.id} />
              <textarea
                name="adminNotes"
                rows={4}
                maxLength={1000}
                defaultValue={order.adminNotes ?? ""}
                placeholder="Seguimiento, comprobante recibido, incidencias…"
                className="w-full border border-line bg-void px-3 py-2 text-sm outline-none focus:border-acid/60"
              />
              <button className="chamfer-sm h-9 w-full border border-line font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-acid/50 hover:text-acid">
                Guardar notas
              </button>
            </form>
          </section>

          <p className="font-mono text-[0.52rem] leading-relaxed tracking-[0.04em] text-bone/20">
            Estados: {ORDER_STATUSES.map((item) => item.label).join(" · ")}. Las transiciones se validan
            en el servidor y se registran en auditoría.
          </p>
        </div>
      </div>
    </div>
  );
}
