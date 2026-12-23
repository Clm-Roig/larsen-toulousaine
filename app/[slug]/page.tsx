import { Suspense } from "react";
import GigPage from "./gig-page";
import Layout from "@/components/Layout";
import { Center, Loader } from "@mantine/core";
import type { Metadata } from "next";
import {
  getDataFromGigSlug,
  getGigTitleFromGigSlug,
} from "@/domain/Gig/Gig.service";
import dayjs from "@/lib/dayjs";
import { V_SEPARATOR } from "@/utils/utils";
import { getGig } from "@/domain/Gig/Gig.webService";
import { MAIN_CITY } from "@/domain/Place/constants";
import { getMetadata } from "@/utils/metadata";
import { notFound } from "next/navigation";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

interface Props {
  params: Promise<{ slug: string }>;
}

const IGNORED_SLUGS = new Set([
  "icon",
  "favicon.ico",
  "apple-icon",
  "robots.txt",
  "sitemap.xml",
]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  // To avoid 404 API errors
  if (IGNORED_SLUGS.has(decodedSlug)) {
    notFound();
  }

  const gig = await getGig(decodedSlug);
  if (!gig) notFound();

  const {
    date,
    dateObject: gigDate,
    bandNames,
  } = getDataFromGigSlug(decodedSlug);
  const gigTitle = getGigTitleFromGigSlug(decodedSlug);
  const dateString =
    // check if gigDate is a valid date (for a festival, it's not because there is only the year)
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    gigDate && !isNaN(gigDate.getTime())
      ? " le " + dayjs(gigDate).format("dddd D MMMM YYYY")
      : date;

  const description = `${bandNames.join(V_SEPARATOR)}${dateString} - ${
    gig.place.name
  }${gig.place.city && gig.place.city !== MAIN_CITY ? ` (${gig.place.city})` : ""}`;

  return getMetadata(
    {
      title: gigTitle,
      description,
      assets: gig.imageUrl,
    },
    {
      ...(gig.imageUrl ? { images: gig.imageUrl } : {}),
      title: gigTitle,
      description,
    },
  );
}

export default async function Page({ params }: Props) {
  const { slug: gigSlug } = await params;
  return (
    <Layout withPaper>
      <Suspense
        fallback={
          <Center>
            <Loader />
          </Center>
        }
      >
        <GigPage gigSlug={gigSlug} />
      </Suspense>
    </Layout>
  );
}
