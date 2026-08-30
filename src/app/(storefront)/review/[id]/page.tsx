import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ReviewForm } from "@/components/review-form";

export const metadata: Metadata = {
  title: "Leave a Review",
  robots: { index: false },
};

export default async function ReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ rating?: string }>;
}) {
  const { id } = await params;
  const { rating: ratingParam } = await searchParams;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { variant: { include: { product: true } } } },
      review: true,
    },
  });
  if (!order) notFound();

  const productNames = [...new Set(order.items.map((i) => i.variant.product.name))];
  const productLine =
    productNames.length === 1 ? productNames[0] : "your recent pieces";

  return (
    <div className="mx-auto w-full max-w-xl px-5 py-16 text-center sm:px-8">
      <p className="font-sans text-sm uppercase tracking-[0.3em] text-cocoa">
        Order #{order.id.slice(-8).toUpperCase()}
      </p>
      <h1 className="mt-2 font-display text-3xl text-espresso sm:text-4xl">
        How did {productLine} make you feel?
      </h1>

      {order.status !== "DELIVERED" ? (
        <p className="mt-10 font-sans text-lg text-espresso/60">
          This review link isn&apos;t ready just yet — it opens up once your order has been
          marked delivered.
        </p>
      ) : order.review ? (
        <p className="mt-10 font-sans text-lg text-espresso/60">
          You&apos;ve already reviewed this order — thank you!
        </p>
      ) : (
        <div className="mt-10">
          <ReviewForm
            orderId={order.id}
            initialRating={ratingParam ? parseInt(ratingParam, 10) : undefined}
          />
        </div>
      )}
    </div>
  );
}
