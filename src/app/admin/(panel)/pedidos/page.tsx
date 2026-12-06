import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ORDER_STATUSES, ORDER_STATUS_MAP } from "@/lib/constants";
import { formatMoney } from "@/lib/money";
import { listOrders } from "@/lib/services/orders";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status = "all", q = "" } = await searchParams;
  const orders = await listOrders({ status, query: q, take: 200 });

  return (
    <div className="space-y-5">
      <div>
        <span className="eyebrow text-acid">Operación</span>
        <h1 className="display mt-2 text-4xl text-bone">Pedidos</h1>
        <p className="mt-1 text-sm text-bone/40">
          {orders.length} {orders.length === 1 ? "pedido" : "pedidos"} en esta vista
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[{ value: "all", label: "Todos" }, ...ORDER_STATUSES].map((item) => {
          const active = status === item.value;
          return (
            <Link
              key={item.value}
              href={`/admin/pedidos?status=${item.value}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              className={`chamfer-sm border px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] transition ${
                active ? "border-acid bg-acid text-void" : "border-line text-bone/50 hover:border-bone/30 hover:text-bone"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <form className="flex max-w-md items-center gap-2" action="/admin/pedidos">
        <input type="hidden" name="status" value={status} />
        <div className="relative flex-1">
          <Icon name="search" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-bone/30" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Folio, nombre, correo o teléfono"
            className="chamfer-sm h-10 w-full border border-line bg-void pl-9 pr-3 text-sm outline-none focus:border-acid/60"
          />
        </div>
        <button className="chamfer-sm h-10 border border-line px-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-bone/40 hover:text-bone">
          Buscar
        </button>
      </form>

      <div className="overflow-x-auto border border-line bg-[#0A0810]">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-line font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/30">
              <th className="px-4 py-3">Folio</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Servicios</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-bone/30">
                  No hay pedidos con estos filtros.
                </td>
              </tr>
            )}
            {orders.map((order) => {
              const meta = ORDER_STATUS_MAP[order.status as keyof typeof ORDER_STATUS_MAP];
              return (
                <tr key={order.id} className="transition hover:bg-bone/[0.02]">
                  <td className="px-4 py-3">
                    <Link href={`/admin/pedidos/${order.id}`} className="font-mono text-[0.7rem] text-acid/90 hover:text-acid">
                      {order.code}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[0.8rem] text-bone/80">{order.customerName}</p>
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.08em] text-bone/25">
                      {order.customerPhone}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[0.75rem] text-bone/50">
                    {order.items.length} {order.items.length === 1 ? "servicio" : "servicios"}
                  </td>
                  <td className="px-4 py-3 font-mono text-[0.72rem] text-bone/80">{formatMoney(order.total)}</td>
                  <td className="px-4 py-3">
                    <Badge tone={order.status === "delivered" || order.status === "paid" ? "acid" : order.status === "cancelled" ? "danger" : "neutral"}>
                      {meta?.label ?? order.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-[0.58rem] text-bone/35">
                    {new Intl.DateTimeFormat("es-MX", { dateStyle: "short", timeStyle: "short" }).format(order.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/pedidos/${order.id}`} className="inline-flex h-8 items-center gap-1.5 border border-line px-2.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/60 transition hover:border-acid/50 hover:text-acid">
                      Gestionar
                      <Icon name="arrowRight" size={12} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
