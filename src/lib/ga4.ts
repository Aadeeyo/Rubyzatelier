import "server-only";
import { BetaAnalyticsDataClient } from "@google-analytics/data";
import { ga4DateRange, type RangeOption } from "@/lib/date-range";

let client: BetaAnalyticsDataClient | null | undefined;

function getClient(): BetaAnalyticsDataClient | null {
  if (client !== undefined) return client;

  const encoded = process.env.GA4_SERVICE_ACCOUNT_KEY_BASE64;
  if (!encoded) {
    client = null;
    return client;
  }

  try {
    const credentials = JSON.parse(Buffer.from(encoded, "base64").toString("utf-8"));
    client = new BetaAnalyticsDataClient({ credentials });
  } catch (err) {
    console.error("[ga4] Failed to parse GA4_SERVICE_ACCOUNT_KEY_BASE64:", err);
    client = null;
  }

  return client;
}

export interface GA4Overview {
  activeUsers: number;
  sessions: number;
  pageViews: number;
  newUsers: number;
  returningUsers: number;
  channels: { channel: string; sessions: number }[];
  socialSessions: number;
  searchSessions: number;
}

/**
 * Returns null (never throws) when GA4 isn't configured yet, or when the
 * API call fails for any reason - the analytics page falls back to showing
 * only the database-backed metrics in that case.
 */
export async function getGA4Overview(range: RangeOption): Promise<GA4Overview | null> {
  const propertyId = process.env.GA4_PROPERTY_ID;
  const analyticsClient = getClient();
  if (!propertyId || !analyticsClient) return null;

  const dateRanges = [ga4DateRange(range)];
  const property = `properties/${propertyId}`;

  try {
    const [[summaryResp], [channelResp], [newVsReturningResp]] = await Promise.all([
      analyticsClient.runReport({
        property,
        dateRanges,
        metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }],
      }),
      analyticsClient.runReport({
        property,
        dateRanges,
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        limit: 10,
      }),
      analyticsClient.runReport({
        property,
        dateRanges,
        dimensions: [{ name: "newVsReturning" }],
        metrics: [{ name: "activeUsers" }],
      }),
    ]);

    const summaryRow = summaryResp.rows?.[0];
    const activeUsers = Number(summaryRow?.metricValues?.[0]?.value ?? 0);
    const sessions = Number(summaryRow?.metricValues?.[1]?.value ?? 0);
    const pageViews = Number(summaryRow?.metricValues?.[2]?.value ?? 0);

    const channels = (channelResp.rows ?? []).map((row) => ({
      channel: row.dimensionValues?.[0]?.value ?? "Unknown",
      sessions: Number(row.metricValues?.[0]?.value ?? 0),
    }));

    let newUsers = 0;
    let returningUsers = 0;
    for (const row of newVsReturningResp.rows ?? []) {
      const label = row.dimensionValues?.[0]?.value;
      const value = Number(row.metricValues?.[0]?.value ?? 0);
      if (label === "new") newUsers = value;
      else if (label === "returning") returningUsers = value;
    }

    const socialSessions = channels.find((c) => c.channel === "Social")?.sessions ?? 0;
    const searchSessions = channels.find((c) => c.channel === "Organic Search")?.sessions ?? 0;

    return { activeUsers, sessions, pageViews, newUsers, returningUsers, channels, socialSessions, searchSessions };
  } catch (err) {
    console.error("[ga4] Failed to fetch GA4 report:", err);
    return null;
  }
}
