import { prisma } from "../prisma";
import { businessDayKey, businessDaysAgo } from "../time";

const PRODUCT_VIEW_TYPES = ["product_view"];
export const ANALYTICS_RETENTION_DAYS = Number(process.env.ANALYTICS_RETENTION_DAYS || 90);

export async function recordEvent(input: {
  type: string;
  path?: string | null;
  productSlug?: string | null;
  value?: number | null;
  meta?: string | null;
}) {
  if (input.productSlug) {
    const product = await prisma.product.findUnique({
      where: { slug: input.productSlug },
      select: { id: true },
    });
    await prisma.siteEvent.create({
      data: {
        type: input.type,
        path: input.path ?? null,
        productId: product?.id ?? null,
        productSlug: input.productSlug,
        value: input.value ?? null,
        meta: input.meta ?? null,
      },
    });
    return;
  }
  await prisma.siteEvent.create({
    data: {
      type: input.type,
      path: input.path ?? null,
      value: input.value ?? null,
      meta: input.meta ?? null,
    },
  });
}

export async function getDashboardMetrics() {
  const since = businessDaysAgo(13);

  const [
    pageViews,
    productViews,
    whatsappClicks,
    addToCart,
    ordersCreated,
    orderCount,
    revenueAgg,
    statusCounts,
    topViewed,
    topSold,
    ordersByDay,
  ] = await Promise.all([
    prisma.siteEvent.count({ where: { type: "page_view", createdAt: { gte: since } } }),
    prisma.siteEvent.count({ where: { type: { in: PRODUCT_VIEW_TYPES }, createdAt: { gte: since } } }),
    prisma.siteEvent.count({ where: { type: "whatsapp_click", createdAt: { gte: since } } }),
    prisma.siteEvent.count({ where: { type: "add_to_cart", createdAt: { gte: since } } }),
    prisma.siteEvent.count({ where: { type: "order_created", createdAt: { gte: since } } }),
    prisma.order.count({ where: { createdAt: { gte: since } } }),
    prisma.order.aggregate({
      where: { status: { in: ["paid", "processing", "delivered"] }, createdAt: { gte: since } },
      _sum: { total: true },
      _avg: { total: true },
    }),
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.siteEvent.groupBy({
      by: ["productSlug"],
      where: { type: { in: PRODUCT_VIEW_TYPES }, createdAt: { gte: since }, productSlug: { not: null } },
      _count: { _all: true },
      orderBy: { _count: { productSlug: "desc" } },
      take: 5,
    }),
    prisma.orderItem.groupBy({
      by: ["name", "slug"],
      where: { order: { createdAt: { gte: since } } },
      _sum: { quantity: true, lineTotal: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
    prisma.order.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true, total: true, status: true },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  const dayMap = new Map<string, { revenue: number; orders: number }>();
  for (let index = 0; index < 14; index += 1) {
    const date = new Date(since.getTime() + index * 24 * 60 * 60 * 1000);
    dayMap.set(businessDayKey(date), { revenue: 0, orders: 0 });
  }
  for (const order of ordersByDay) {
    const key = businessDayKey(order.createdAt);
    const entry = dayMap.get(key);
    if (entry) {
      entry.orders += 1;
      if (["paid", "processing", "delivered"].includes(order.status)) entry.revenue += order.total;
    }
  }

  const statusMap = statusCounts.reduce<Record<string, number>>((acc, row) => {
    acc[row.status] = row._count._all;
    return acc;
  }, {});

  const conversion = pageViews > 0 ? (orderCount / pageViews) * 100 : 0;

  return {
    pageViews,
    productViews,
    whatsappClicks,
    addToCart,
    ordersCreated,
    orderCount,
    revenue: revenueAgg._sum.total ?? 0,
    averageTicket: Math.round(revenueAgg._avg.total ?? 0),
    conversion: Math.round(conversion * 100) / 100,
    statusCounts: statusMap,
    topViewed: topViewed.map((row) => ({
      slug: row.productSlug ?? "—",
      views: row._count._all,
    })),
    topSold: topSold.map((row) => ({
      name: row.name,
      slug: row.slug,
      quantity: row._sum.quantity ?? 0,
      revenue: row._sum.lineTotal ?? 0,
    })),
    series: Array.from(dayMap.entries()).map(([date, value]) => ({ date, ...value })),
  };
}

type DailyEventRow = { day: string; type: string; count: number };
type DailyOrderRow = { day: string; orders: number; revenue: number };

/**
 * Consolida en `AnalyticsDaily` los días dentro de la ventana de retención y
 * después borra los eventos crudos más viejos. Es idempotente: se puede correr
 * varias veces al día sin duplicar nada.
 */
export async function rollupAnalytics(
  retentionDays: number = ANALYTICS_RETENTION_DAYS,
): Promise<{ days: number; deletedEvents: number }> {
  const since = businessDaysAgo(retentionDays);
  const todayKey = businessDayKey();

  const eventRows = await prisma.$queryRaw<DailyEventRow[]>`
    SELECT to_char(("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/Mexico_City'), 'YYYY-MM-DD') AS day,
           "type",
           count(*)::int AS count
    FROM "SiteEvent"
    WHERE "createdAt" >= ${since}
    GROUP BY 1, 2
  `;

  const orderRows = await prisma.$queryRaw<DailyOrderRow[]>`
    SELECT to_char(("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/Mexico_City'), 'YYYY-MM-DD') AS day,
           count(*)::int AS orders,
           coalesce(sum(CASE WHEN "status" IN ('paid', 'processing', 'delivered') THEN "total" ELSE 0 END), 0)::int AS revenue
    FROM "Order"
    WHERE "createdAt" >= ${since}
    GROUP BY 1
  `;

  const days = new Map<
    string,
    { pageViews: number; productViews: number; whatsappClicks: number; addToCart: number; ordersCreated: number; ordersCount: number; revenue: number }
  >();

  const ensure = (day: string) => {
    const existing = days.get(day);
    if (existing) return existing;
    const created = { pageViews: 0, productViews: 0, whatsappClicks: 0, addToCart: 0, ordersCreated: 0, ordersCount: 0, revenue: 0 };
    days.set(day, created);
    return created;
  };

  for (const row of eventRows) {
    if (row.day >= todayKey) continue;
    const entry = ensure(row.day);
    if (row.type === "page_view") entry.pageViews += row.count;
    else if (row.type === "product_view") entry.productViews += row.count;
    else if (row.type === "whatsapp_click") entry.whatsappClicks += row.count;
    else if (row.type === "add_to_cart") entry.addToCart += row.count;
    else if (row.type === "order_created") entry.ordersCreated += row.count;
  }

  for (const row of orderRows) {
    if (row.day >= todayKey) continue;
    const entry = ensure(row.day);
    entry.ordersCount += row.orders;
    entry.revenue += row.revenue;
  }

  for (const [day, values] of days) {
    await prisma.analyticsDaily.upsert({
      where: { day },
      update: values,
      create: { day, ...values },
    });
  }

  const deleted = await prisma.siteEvent.deleteMany({ where: { createdAt: { lt: since } } });
  return { days: days.size, deletedEvents: deleted.count };
}
