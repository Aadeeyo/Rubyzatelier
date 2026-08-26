export const RANGE_OPTIONS = ["7d", "30d", "90d", "all"] as const;
export type RangeOption = (typeof RANGE_OPTIONS)[number];

export const RANGE_LABELS: Record<RangeOption, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
  all: "All time",
};

const RANGE_DAYS: Record<RangeOption, number | undefined> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
  all: undefined,
};

export function dbRangeStart(range: RangeOption): Date | undefined {
  const days = RANGE_DAYS[range];
  if (!days) return undefined;
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

// GA4's Data API takes explicit start/end dates rather than an open-ended
// range - "2015-01-01" stands in for "all time" since it predates any
// plausible GA4 property creation date.
export function ga4DateRange(range: RangeOption): { startDate: string; endDate: string } {
  const days = RANGE_DAYS[range];
  return {
    startDate: days ? `${days}daysAgo` : "2015-01-01",
    endDate: "today",
  };
}
