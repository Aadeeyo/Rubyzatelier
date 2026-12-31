import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminReviewsPage() {
  await requireAdminPage();
  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    include: { order: true },
  });

  return (
    <div>
      <h1 className="font-display text-3xl text-espresso">Reviews</h1>
      <p className="mt-2 font-sans text-espresso/60">
        Every submitted review, whether or not it was published as a testimonial. Only 4-5 heel
        reviews with a written note are published automatically.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-cocoa/15 bg-cream">
        <table className="w-full font-sans text-left">
          <thead>
            <tr className="border-b border-cocoa/15 text-sm uppercase tracking-widest text-cocoa">
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Rating</th>
              <th className="px-5 py-3">Note</th>
              <th className="px-5 py-3">Published</th>
              <th className="px-5 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => {
              const published = r.rating >= 4 && Boolean(r.note);
              return (
                <tr key={r.id} className="border-b border-cocoa/10 last:border-0">
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/orders/${r.orderId}`}
                      className="text-espresso hover:text-terracotta"
                    >
                      #{r.orderId.slice(-8).toUpperCase()}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-espresso/70">{r.customerName}</td>
                  <td className="px-5 py-3 text-espresso/70">{r.rating}★</td>
                  <td className="max-w-xs truncate px-5 py-3 text-espresso/70">
                    {r.note ?? "—"}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={
                        published
                          ? "rounded-full bg-green-100 px-3 py-1 text-xs text-green-800"
                          : "rounded-full bg-cocoa/10 px-3 py-1 text-xs text-espresso/60"
                      }
                    >
                      {published ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-espresso/50">{r.createdAt.toLocaleDateString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {reviews.length === 0 && (
          <p className="p-6 font-sans text-espresso/50">No reviews submitted yet.</p>
        )}
      </div>
    </div>
  );
}
