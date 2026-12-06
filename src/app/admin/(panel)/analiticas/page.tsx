import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/money";
import { getDashboardMetrics } from "@/lib/services/analytics";
import { ORDER_STATUS_MAP } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const metrics = await getDashboardMetrics();
  const maxRevenue = Math.max(1, ...metrics.series.map((point) => point.revenue));
  const maxSold = Math.max(1, ...metrics.topSold.map((item) => item.quantity));
  const statusTotal = Object.values(metrics.statusCounts).reduce((sum, value) => sum + value, 0);

  return (
    <div className="space-y-5">
      <div>
        <span className="eyebrow text-acid">Datos</span>
        <h1 className="display mt-2 text-4xl text-bone">Analíticas</h1>
        <p className="mt-1 text-sm text-bone/40">Ventana de 14 días · datos propios del sitio</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Ingresos cobrados", value: formatMoney(metrics.revenue), icon: "bank" as const },
          { label: "Ticket promedio", value: formatMoney(metrics.averageTicket), icon: "tag" as const },
          { label: "Pedidos", value: String(metrics.orderCount), icon: "cart" as const },
          { label: "Conversión", value: `${metrics.conversion.toFixed(2)}%`, icon: "chart" as const },
        ].map((item) => (
          <div key={item.label} className="border border-line bg-[#0A0810] p-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35">{item.label}</p>
              <Icon name={item.icon} size={14} className="text-bone/20" />
            </div>
            <p className="mt-2 font-mono text-xl font-bold text-acid">{item.value}</p>
          </div>
        ))}
      </div>

      <section className="border border-line bg-[#0A0810] p-5">
        <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/50">
          Ingresos diarios
        </h2>
        <div className="relative flex h-56 items-end gap-1.5">
          {metrics.revenue === 0 && (
            <p className="absolute inset-0 flex items-center justify-center font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/20">
              Sin ingresos en el periodo
            </p>
          )}
          {metrics.series.map((point) => (
            <div key={point.date} className="group flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="font-mono text-[0.45rem] text-bone/0 transition group-hover:text-bone/60">
                {Math.round(point.revenue / 100)}
              </span>
              <div
                className="w-full bg-gradient-to-t from-neon/30 to-acid/80"
                style={{ height: `${Math.max(2, (point.revenue / maxRevenue) * 100)}%`, minHeight: 2 }}
                title={`${point.date}: ${formatMoney(point.revenue)}`}
              />
              <span className="font-mono text-[0.45rem] text-bone/20">{point.date.slice(8)}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="border border-line bg-[#0A0810] p-5">
          <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/50">
            Productos más vendidos
          </h2>
          {metrics.topSold.length === 0 ? (
            <p className="text-[0.75rem] text-bone/30">Sin ventas en el periodo.</p>
          ) : (
            <ul className="space-y-3">
              {metrics.topSold.map((item) => (
                <li key={item.slug}>
                  <div className="flex items-center justify-between text-[0.72rem]">
                    <span className="text-bone/70">{item.name}</span>
                    <span className="font-mono text-bone/40">{formatMoney(item.revenue)}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full bg-line/50">
                    <div className="h-full bg-acid/70" style={{ width: `${(item.quantity / maxSold) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border border-line bg-[#0A0810] p-5">
          <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/50">
            Productos más consultados
          </h2>
          {metrics.topViewed.length === 0 ? (
            <p className="text-[0.75rem] text-bone/30">Sin datos de navegación todavía.</p>
          ) : (
            <ul className="space-y-2">
              {metrics.topViewed.map((item) => (
                <li key={item.slug} className="flex items-center justify-between border-b border-line/60 pb-2 text-[0.72rem]">
                  <span className="text-bone/70">{item.slug}</span>
                  <span className="font-mono text-bone/40">{item.views} vistas</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="border border-line bg-[#0A0810] p-5">
        <h2 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/50">
          Pedidos por estado
        </h2>
        {statusTotal === 0 ? (
          <p className="py-4 text-center text-[0.75rem] text-bone/35">
            Aún no hay pedidos registrados en el periodo.
          </p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(metrics.statusCounts).map(([status, count]) => (
              <li key={status} className="flex items-center justify-between border border-line px-3 py-2">
                <span className="text-[0.72rem] text-bone/65">
                  {ORDER_STATUS_MAP[status as keyof typeof ORDER_STATUS_MAP]?.label ?? status}
                </span>
                <span className="font-mono text-[0.7rem] text-acid">
                  {count}{" "}
                  <span className="text-bone/25">
                    ({Math.round((count / statusTotal) * 100)}%)
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
