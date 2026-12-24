import { appTimezone } from "@/domain/constants";
import dayjs from "@/lib/dayjs";

import { Prisma } from "@prisma/client";
import { revalidateTag } from "next/cache";

export const gigListOrderBy: Prisma.GigOrderByWithAggregationInput[] = [
  {
    date: Prisma.SortOrder.asc,
  },
  // Gigs with name have priority because festivals (= with name) must appear before gigs
  { name: Prisma.SortOrder.asc },
  { slug: Prisma.SortOrder.asc },
];

export const completeGigInclude = {
  organization: true,
  place: true,
  bands: {
    include: {
      band: {
        include: {
          genres: true,
        },
      },
    },
  },
} satisfies Prisma.GigInclude;

export type RawGigFromPrisma = Prisma.GigGetPayload<{
  include: typeof completeGigInclude;
}>;

export type FlattenedGig<
  TGig extends { bands: { band: object; order: number }[] },
> = Omit<TGig, "bands"> & {
  bands: (TGig["bands"][number]["band"] & { order: number })[];
};

export const flattenGigBands = <
  TGig extends { bands: { band: object; order: number }[] },
>(
  gig: TGig,
): FlattenedGig<TGig> => {
  const { bands, ...rest } = gig;
  return {
    ...rest,
    bands: bands.map((b) => ({ ...b.band, order: b.order })),
  } as FlattenedGig<TGig>;
};

/**
 * Returns a normalized cache key (`gigs-month:YYYY-MM`) if the provided date
 * range matches a full calendar month in the Europe/Paris timezone (from the
 * 1st at 00:00:00 to the last day at 23:59), or `null` otherwise.
 */
export const getGigsCacheKeyFromTwoDates = (
  from: string,
  to: string,
): string | null => {
  const start = dayjs(from).tz(appTimezone);
  const end = dayjs(to).tz(appTimezone);

  if (!start.isValid() || !end.isValid()) {
    return null;
  }

  const sameMonth =
    start.year() === end.year() && start.month() === end.month();

  const isMonthStart =
    start.date() === 1 &&
    start.hour() === 0 &&
    start.minute() === 0 &&
    start.second() === 0;

  const isMonthEnd =
    end.date() === end.daysInMonth() &&
    end.hour() === 23 &&
    end.minute() === 59;

  if (!sameMonth || !isMonthStart || !isMonthEnd) {
    return null;
  }

  return `gigs-month:${start.format("YYYY-MM")}`;
};

/**
 * Returns the normalized cache key (`gigs-month:YYYY-MM`) for a single gig
 * date in the Europe/Paris timezone, or `null` if the date is invalid.
 */
export function getGigsCacheKeyFromOneDate(date: Date | string): string | null {
  const parsed = dayjs(date).tz(appTimezone);
  if (!parsed.isValid()) {
    return null;
  }
  return `gigs-month:${parsed.format("YYYY-MM")}`;
}

/**
 * Invalidates the `gigs-month:YYYY-MM` cache tag for the month of `date`
 * (Europe/Paris). Returns `false` if `date` cannot be parsed.
 */
export function revalidateGigsCache(date: Date | string): boolean {
  revalidateTag("gigs", { expire: 0 });
  const cachedMonthGigsKey = getGigsCacheKeyFromOneDate(date);
  if (cachedMonthGigsKey) {
    revalidateTag(cachedMonthGigsKey, { expire: 0 });
    return true;
  }
  return false;
}
