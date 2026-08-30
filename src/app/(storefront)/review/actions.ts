"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { friendlyActionError } from "@/lib/errors";
import { revalidateStorefront } from "@/lib/revalidate";

const schema = z.object({
  orderId: z.string(),
  rating: z.number().int().min(1).max(5),
  note: z.string().optional(),
});

export async function submitReview(input: z.infer<typeof schema>) {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: friendlyActionError(parsed.error, "Invalid review.") };
  }
  const data = parsed.data;

  const order = await prisma.order.findUnique({
    where: { id: data.orderId },
    include: { address: true, customer: true, review: true },
  });
  if (!order) return { ok: false as const, error: "Order not found." };
  if (order.status !== "DELIVERED") {
    return { ok: false as const, error: "This order hasn't been marked delivered yet." };
  }
  if (order.review) {
    return { ok: false as const, error: "This order has already been reviewed." };
  }

  const customerName = order.address?.fullName ?? order.customer?.name ?? "A Rubyzatelier customer";
  const note = data.note?.trim() || undefined;

  try {
    await prisma.review.create({
      data: {
        orderId: order.id,
        customerName,
        rating: data.rating,
        note: note ?? null,
      },
    });

    if (data.rating >= 4 && note) {
      await prisma.testimonial.create({
        data: {
          customerName,
          quote: note,
          rating: data.rating,
          status: "PUBLISHED",
        },
      });
      revalidateStorefront();
    }

    return { ok: true as const };
  } catch (err) {
    return { ok: false as const, error: friendlyActionError(err, "Could not submit your review.") };
  }
}
