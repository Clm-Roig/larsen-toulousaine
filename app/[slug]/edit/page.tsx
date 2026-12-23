import { Suspense } from "react";
import Layout from "@/components/Layout";
import { Center, Loader } from "@mantine/core";
import EditGig from "./edit-gig-page";
import { getMetadata } from "@/utils/metadata";

export const metadata = getMetadata({
  title: "Édition d'un concert",
});

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Layout title="Éditer un concert" withPaper>
      <Center>
        <Suspense fallback={<Loader />}>
          <EditGig params={params} />
        </Suspense>
      </Center>
    </Layout>
  );
}
