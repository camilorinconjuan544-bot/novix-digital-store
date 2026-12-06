import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ORDER_STATUS_MAP } from "@/lib/constants";
import { formatMoney } from "@/lib/money";
import { getDashboardMetrics } from "@/lib/services/analytics";
import { listOrders } from "@/lib/services/orders";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function Stat({
  label,
  value,
  hint,
  icon,
  tone = "bone",
}: {
  label: string;
  value: string;
  hint?: string;
  icon: IconName;
  tone?: "bone" | "acid" | "electric" | "neon";
}) {
  const tones = {
    bone: "text-bone",
    acid: "text-acid",
    electric: "text-electric",
    neon: "text-neon",
  };
  return (
    <div className="border border-line bg-[#0A0810] p-4">
      <div className="flex items-start justify-between">
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/35">{label}</p>
        <Icon name={icon} size={15} className="text-bone/20" />
      </div>
      <p className={`mt-3 font-mono text-2xl font-bold ${tones[tone]}`}>{value}</p>
      {hint && <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">{hint}</p>}
    </div>
  );
}

export default async function AdminDashboardPage() {
  const [metrics, recentOrders, unverified] = await Promise.all([
    getDashboardMetrics(),
    listOrders({ take: 6 }),
    prisma.product.count({ where: { priceVerified: false, active: true } }),
  ]);

  const maxRevenue = Math.max(1, ...metrics.series.map((point) => point.revenue));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow text-acid">Panel</span>
          <h1 className="display mt-2 text-4xl text-bone">Resumen comercial</h1>
          <p className="mt-1 text-sm text-bone/40">
            Últimos 14 días · actualizado en cada visita
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/productos/nuevo"
            className="chamfer-sm flex h-10 items-center gap-2 bg-acid px-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-void"
          >
            <Icon name="plus" size={14} />
            Nuevo producto
          </Link>
          <Link
            href="/admin/pedidos"
            className="chamfer-sm flex h-10 items-center gap-2 border border-line px-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone/70 transition hover:border-bone/40"
          >
            Ver pedidos
          </Link>
        </div>
      </div>

      {unverified > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-acid/30 bg-acid/[0.05] px-4 py-3">
          <p className="flex items-center gap-2 text-[0.8rem] text-bone/70">
            <Icon name="alert" size={15} className="text-acid" />
            {unverified} {unverified === 1 ? "producto tiene" : "productos tienen"} precio de
            referencia sin verificar. Se muestran con la etiqueta REF. en la tienda.
          </p>
          <Link
            href="/admin/productos"
            className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-acid underline-offset-4 hover:underline"
          >
            Revisar precios
          </Link>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Stat label="Ingresos cobrados" value={formatMoney(metrics.revenue)} icon="bank" tone="acid" hint="14 días" />
        <Stat label="Pedidos" value={String(metrics.orderCount)} icon="cart" hint={`${metrics.ordersCreated} eventos de compra`} />
        <Stat label="Por atender" value={String((metrics.statusCounts.pending ?? 0) + (metrics.statusCounts.awaiting_payment ?? 0))} icon="clock" tone="electric" hint="Pendiente + esperando pago" />
        <Stat label="Ticket promedio" value={formatMoney(metrics.averageTicket)} icon="tag" />
        <Stat label="Conversión" value={`${metrics.conversion.toFixed(2)}%`} icon="chart" tone="neon" hint="pedidos / vistas" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <section className="border border-line bg-[#0A0810] p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Ingresos por día
            </h2>
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
              Solo pedidos pagados o entregados
            </span>
          </div>
          <div className="relative flex h-44 items-end gap-1.5">
            {metrics.revenue === 0 && (
              <p className="absolute inset-0 flex items-center justify-center font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/20">
                Sin ingresos en el periodo
              </p>
            )}
            {metrics.series.map((point) => (
              <div key={point.date} className="group flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  className="w-full bg-gradient-to-t from-neon/40 to-acid/80 transition group-hover:from-neon/60 group-hover:to-acid"
                  style={{ height: `${Math.max(2, (point.revenue / maxRevenue) * 100)}%`, minHeight: 2 }}
                  title={`${point.date}: ${formatMoney(point.revenue)} · ${point.orders} pedidos`}
                />
                <span className="font-mono text-[0.45rem] text-bone/20">
                  {point.date.slice(8)}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-line bg-[#0A0810] p-5">
          <h2 className="mb-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
            Embudo
          </h2>
          <ul className="space-y-3">
            {[
              { label: "Vistas de página", value: metrics.pageViews },
              { label: "Vistas de producto", value: metrics.productViews },
              { label: "Agregados al carrito", value: metrics.addToCart },
              { label: "Pedidos generados", value: metrics.orderCount },
              { label: "Clics a WhatsApp", value: metrics.whatsappClicks },
            ].map((row, index, array) => {
              const max = Math.max(1, array[0].value);
              return (
                <li key={row.label}>
                  <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.1em] text-bone/40">
                    <span>{row.label}</span>
                    <span className="text-bone/70">{row.value}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full bg-line/60">
                    <div
                      className="h-full bg-acid/70"
                      style={{ width: `${Math.max(2, (row.value / max) * 100)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="border border-line bg-[#0A0810]">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Más vendidos
            </h2>
            <Link href="/admin/analiticas" className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-acid/70 hover:text-acid">
              Ver más
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {metrics.topSold.length === 0 && (
              <li className="px-4 py-6 text-center text-[0.75rem] text-bone/30">Sin ventas todavía</li>
            )}
            {metrics.topSold.map((item, index) => (
              <li key={item.slug} className="flex items-center justify-between px-4 py-3">
                <span className="flex items-center gap-3 text-[0.8rem] text-bone/70">
                  <span className="font-mono text-[0.55rem] text-bone/25">0{index + 1}</span>
                  {item.name}
                </span>
                <span className="font-mono text-[0.65rem] text-acid">{item.quantity} u.</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border border-line bg-[#0A0810]">
          <div className="border-b border-line px-4 py-3">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Más consultados
            </h2>
          </div>
          <ul className="divide-y divide-line">
            {metrics.topViewed.length === 0 && (
              <li className="px-4 py-6 text-center text-[0.75rem] text-bone/30">Sin datos de navegación</li>
            )}
            {metrics.topViewed.map((item, index) => (
              <li key={item.slug} className="flex items-center justify-between px-4 py-3">
                <span className="flex items-center gap-3 text-[0.8rem] text-bone/70">
                  <span className="font-mono text-[0.55rem] text-bone/25">0{index + 1}</span>
                  {item.slug}
                </span>
                <span className="font-mono text-[0.65rem] text-bone/40">{item.views} vistas</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border border-line bg-[#0A0810]">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/60">
              Pedidos recientes
            </h2>
            <Link href="/admin/pedidos" className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-acid/70 hover:text-acid">
              Todos
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {recentOrders.length === 0 && (
              <li className="px-4 py-6 text-center text-[0.75rem] text-bone/30">Aún no hay pedidos</li>
            )}
            {recentOrders.map((order) => (
              <li key={order.id}>
                <Link href={`/admin/pedidos/${order.id}`} className="flex items-center justify-between px-4 py-3 transition hover:bg-bone/[0.03]">
                  <span>
                    <span className="block font-mono text-[0.7rem] text-bone/80">{order.code}</span>
                    <span className="block font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/25">
                      {ORDER_STATUS_MAP[order.status as keyof typeof ORDER_STATUS_MAP]?.label ?? order.status}
                    </span>
                  </span>
                  <span className="font-mono text-[0.65rem] text-bone/60">{formatMoney(order.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
