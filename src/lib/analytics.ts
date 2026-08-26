import { prisma } from "@/lib/prisma";
import { PURCHASE_STATUSES } from "@/lib/customer-lifecycle";
import { dbRangeStart, type RangeOption } from "@/lib/date-range";

export async function getOrderSummary(range: RangeOption) {
  const since = dbRangeStart(range);
  const orders = await prisma.order.findMany({
    where: {
      status: { in: [...PURCHASE_STATUSES] },
      ...(since ? { createdAt: { gte: since } } : {}),
    },
    select: { total: true },
  });

  const orderCount = orders.length;
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const averageOrderValue = orderCount > 0 ? Math.round(revenue / orderCount) : 0;

  return { orderCount, revenue, averageOrderValue };
}

export async function getTopSellingProducts(range: RangeOption, take = 10) {
  const since = dbRangeStart(range);
  const items = await prisma.orderItem.findMany({
    where: {
      order: {
        status: { in: [...PURCHASE_STATUSES] },
        ...(since ? { createdAt: { gte: since } } : {}),
      },
    },
    select: {
      quantity: true,
      unitPrice: true,
      variant: { select: { product: { select: { id: true, name: true, slug: true } } } },
    },
  });

  const byProduct = new Map<
    string,
    { name: string; slug: string; unitsSold: number; revenue: number }
  >();

  for (const item of items) {
    const product = item.variant.product;
    const existing = byProduct.get(product.id) ?? {
      name: product.name,
      slug: product.slug,
      unitsSold: 0,
      revenue: 0,
    };
    existing.unitsSold += item.quantity;
    existing.revenue += item.quantity * item.unitPrice;
    byProduct.set(product.id, existing);
  }

  return [...byProduct.values()].sort((a, b) => b.revenue - a.revenue).slice(0, take);
}
