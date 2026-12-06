import { prisma } from "../prisma";

export type CustomerRecord = {
  key: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  lastOrderAt: Date;
  statuses: Record<string, number>;
};

/**
 * Los clientes se derivan de los pedidos: la tienda no exige registro y no
 * duplica datos personales en una tabla adicional.
 */
export async function listCustomers(options?: { query?: string }): Promise<CustomerRecord[]> {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      customerName: true,
      customerEmail: true,
      customerPhone: true,
      total: true,
      status: true,
      createdAt: true,
    },
  });

  const map = new Map<string, CustomerRecord>();
  for (const order of orders) {
    const key = order.customerPhone || order.customerEmail;
    const existing = map.get(key);
    const paid = ["paid", "processing", "delivered"].includes(order.status);
    if (!existing) {
      map.set(key, {
        key,
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone,
        orders: 1,
        totalSpent: paid ? order.total : 0,
        lastOrderAt: order.createdAt,
        statuses: { [order.status]: 1 },
      });
    } else {
      existing.orders += 1;
      if (paid) existing.totalSpent += order.total;
      existing.statuses[order.status] = (existing.statuses[order.status] ?? 0) + 1;
      if (order.createdAt > existing.lastOrderAt) {
        existing.lastOrderAt = order.createdAt;
        existing.name = order.customerName;
        existing.email = order.customerEmail;
      }
    }
  }

  let customers = Array.from(map.values());
  const query = options?.query?.trim().toLowerCase();
  if (query) {
    customers = customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.phone.includes(query),
    );
  }
  return customers.sort((a, b) => b.lastOrderAt.getTime() - a.lastOrderAt.getTime());
}
