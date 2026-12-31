import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { formatNaira } from "@/lib/utils";
import { getOrderSummary, getTopSellingProducts } from "@/lib/analytics";
import { getGA4Overview } from "@/lib/ga4";
import { RANGE_OPTIONS, RANGE_LABELS, type RangeOption } from "@/lib/date-range";

const CHANNEL_LABELS: Record<string, string> = {
  "Organic Search": "Search (Google, etc.)",
  "Organic Social": "Social",
  Social: "Social",
  Direct: "Direct",
  Referral: "Referral",
  "Paid Search": "Paid Search",
  "Paid Social": "Paid Social",
  Email: "Email",
  Unassigned: "Unassigned",
};

export default async function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  await requireAdminPage();
  const { range: rangeParam } = await searchParams;
  const range: RangeOption = RANGE_OPTIONS.includes(rangeParam as RangeOption)
    ? (rangeParam as RangeOption)
    : "30d";

  const [{ orderCount, revenue, averageOrderValue }, topProducts, ga4] = await Promise.all([
    getOrderSummary(range),
    getTopSellingProducts(range),
    getGA4Overview(range),
  ]);

  const conversionRate =
    ga4 && ga4.sessions > 0 ? ((orderCount / ga4.sessions) * 100).toFixed(1) : null;

  return (
    <div>
      <h1 className="font-display text-3xl text-espresso">Analytics</h1>
      <p className="mt-2 font-sans text-espresso/60">
        Revenue and order figures count only confirmed purchases (paid, processing, dispatched,
        delivered, or picked up) — pending and cancelled orders are excluded.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {RANGE_OPTIONS.map((r) => (
          <Link
            key={r}
            href={`/admin/analytics?range=${r}`}
            className={`rounded-full border px-4 py-1 font-sans text-sm ${
              range === r ? "border-terracotta text-terracotta" : "border-cocoa/25 text-espresso/60"
            }`}
          >
            {RANGE_LABELS[r]}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-cocoa/15 bg-cream p-6">
          <p className="font-sans text-xs uppercase tracking-widest text-cocoa">Orders</p>
          <p className="mt-2 font-display text-3xl text-espresso">{orderCount}</p>
        </div>
        <div className="rounded-xl border border-cocoa/15 bg-cream p-6">
          <p className="font-sans text-xs uppercase tracking-widest text-cocoa">Revenue</p>
          <p className="mt-2 font-display text-3xl text-espresso">{formatNaira(revenue)}</p>
        </div>
        <div className="rounded-xl border border-cocoa/15 bg-cream p-6">
          <p className="font-sans text-xs uppercase tracking-widest text-cocoa">
            Average order value
          </p>
          <p className="mt-2 font-display text-3xl text-espresso">
            {formatNaira(averageOrderValue)}
          </p>
        </div>
      </div>

      {ga4 ? (
        <>
          <h2 className="mt-12 font-display text-2xl text-espresso">Website Traffic</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-cocoa/15 bg-cream p-6">
              <p className="font-sans text-xs uppercase tracking-widest text-cocoa">Visitors</p>
              <p className="mt-2 font-display text-3xl text-espresso">{ga4.activeUsers}</p>
              <p className="mt-1 font-sans text-sm text-espresso/50">
                {ga4.newUsers} new · {ga4.returningUsers} returning
              </p>
            </div>
            <div className="rounded-xl border border-cocoa/15 bg-cream p-6">
              <p className="font-sans text-xs uppercase tracking-widest text-cocoa">Sessions</p>
              <p className="mt-2 font-display text-3xl text-espresso">{ga4.sessions}</p>
              <p className="mt-1 font-sans text-sm text-espresso/50">{ga4.pageViews} page views</p>
            </div>
            <div className="rounded-xl border border-cocoa/15 bg-cream p-6">
              <p className="font-sans text-xs uppercase tracking-widest text-cocoa">
                Conversion rate
              </p>
              <p className="mt-2 font-display text-3xl text-espresso">
                {conversionRate ?? "—"}
                {conversionRate ? "%" : ""}
              </p>
              <p className="mt-1 font-sans text-sm text-espresso/50">Orders ÷ sessions</p>
            </div>
          </div>

          <h3 className="mt-10 font-display text-xl text-espresso">Traffic Sources</h3>
          <div className="mt-4 overflow-x-auto rounded-xl border border-cocoa/15 bg-cream">
            <table className="w-full font-sans text-left">
              <thead>
                <tr className="border-b border-cocoa/15 text-sm uppercase tracking-widest text-cocoa">
                  <th className="px-5 py-3">Source</th>
                  <th className="px-5 py-3">Sessions</th>
                </tr>
              </thead>
              <tbody>
                {ga4.channels.map((c) => (
                  <tr key={c.channel} className="border-b border-cocoa/10 last:border-0">
                    <td className="px-5 py-3 text-espresso/80">
                      {CHANNEL_LABELS[c.channel] ?? c.channel}
                    </td>
                    <td className="px-5 py-3 text-espresso/70">{c.sessions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {ga4.channels.length === 0 && (
              <p className="p-6 font-sans text-espresso/50">No traffic recorded in this period yet.</p>
            )}
          </div>
        </>
      ) : (
        <div className="mt-12 rounded-xl border border-cocoa/15 bg-cream p-6">
          <p className="font-sans text-espresso/60">
            Website traffic metrics aren&apos;t connected yet — add{" "}
            <code className="rounded bg-cocoa/10 px-1.5 py-0.5 text-sm">GA4_PROPERTY_ID</code> and{" "}
            <code className="rounded bg-cocoa/10 px-1.5 py-0.5 text-sm">
              GA4_SERVICE_ACCOUNT_KEY_BASE64
            </code>{" "}
            to the site&apos;s environment variables to see visitors, traffic sources, and
            conversion rate here.
          </p>
        </div>
      )}

      <h2 className="mt-12 font-display text-2xl text-espresso">Top-Selling Products</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-cocoa/15 bg-cream">
        <table className="w-full font-sans text-left">
          <thead>
            <tr className="border-b border-cocoa/15 text-sm uppercase tracking-widest text-cocoa">
              <th className="px-5 py-3">Product</th>
              <th className="px-5 py-3">Units sold</th>
              <th className="px-5 py-3">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((p) => (
              <tr key={p.slug} className="border-b border-cocoa/10 last:border-0">
                <td className="px-5 py-3">
                  <Link
                    href={`/product/${p.slug}`}
                    target="_blank"
                    className="text-espresso hover:text-terracotta"
                  >
                    {p.name}
                  </Link>
                </td>
                <td className="px-5 py-3 text-espresso/70">{p.unitsSold}</td>
                <td className="px-5 py-3 text-espresso/70">{formatNaira(p.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {topProducts.length === 0 && (
          <p className="p-6 font-sans text-espresso/50">
            No confirmed sales in this period yet.
          </p>
        )}
      </div>
    </div>
  );
}
