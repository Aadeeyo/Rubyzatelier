import type { Config } from "@netlify/functions";
import { prisma } from "@/lib/prisma";
import { sendReviewRequestEmail } from "@/lib/email";
import { SITE_URL } from "@/lib/site";

/**
 * Runs daily. Finds orders delivered 3+ days ago with no review request sent
 * yet and no review already submitted, then sends the review-request email.
 * Safe to re-run - reviewRequestSentAt is only stamped on a successful send,
 * so a transient failure just gets retried the next day.
 */
export default async function handler() {
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);

  const orders = await prisma.order.findMany({
    where: {
      status: "DELIVERED",
      deliveredAt: { lte: threeDaysAgo },
      reviewRequestSentAt: null,
      review: null,
    },
    include: {
      address: true,
      customer: true,
      items: { include: { variant: { include: { product: true } } } },
    },
  });

  let sent = 0;
  for (const order of orders) {
    const to = order.guestEmail ?? order.customer?.email;
    if (!to) continue;

    const customerName = order.address?.fullName ?? order.customer?.name ?? "there";
    const productNames = order.items.map((i) => i.variant.product.name);

    const result = await sendReviewRequestEmail({
      to,
      customerName,
      reviewUrl: `${SITE_URL}/review/${order.id}`,
      productNames,
    });

    if (result.sent) {
      await prisma.order.update({
        where: { id: order.id },
        data: { reviewRequestSentAt: new Date() },
      });
      sent++;
    }
  }

  console.log(`[review-requests] sent ${sent} review request(s)`);
  return new Response(JSON.stringify({ sent }), { status: 200 });
}

export const config: Config = {
  schedule: "@daily",
};
