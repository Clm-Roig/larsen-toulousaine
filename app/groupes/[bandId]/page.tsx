import { Box, Center, Loader } from "@mantine/core";
import Layout from "@/components/Layout";
import { Suspense } from "react";
import BandPage from "./band-page";

interface Props {
  params: Promise<{ bandId: string }>;
}

export default function Page({ params }: Props) {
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
          <BandPage params={params} />
        </Suspense>
      </Box>
    </Layout>
  );
}
