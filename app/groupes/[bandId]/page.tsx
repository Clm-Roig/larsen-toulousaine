import { Box, Center, Loader } from "@mantine/core";
import Layout from "@/components/Layout";
import { Suspense } from "react";
import BandPage from "./band-page";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

interface Props {
  params: Promise<{ bandId: string }>;
}

export default async function Page({ params }: Props) {
  const { bandId } = await params;

  return (
    <Layout withPaper>
      <Box>
        <Suspense
          fallback={
            <Center h={200}>
              <Loader />
            </Center>
          }
        >
          <BandPage bandId={bandId} />
        </Suspense>
      </Box>
    </Layout>
  );
}
