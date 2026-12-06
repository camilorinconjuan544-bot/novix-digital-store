import { prisma } from "../prisma";

const PRODUCT_VIEW_TYPES = ["product_view"];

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
  const since = new Date(Date.now() - 13 * 24 * 60 * 60 * 1000);
  since.setHours(0, 0, 0, 0);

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
    dayMap.set(date.toISOString().slice(0, 10), { revenue: 0, orders: 0 });
  }
  for (const order of ordersByDay) {
    const key = order.createdAt.toISOString().slice(0, 10);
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
