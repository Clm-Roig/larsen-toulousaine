import { Box, Center, Loader } from "@mantine/core";
import Layout from "@/components/Layout";
import { Suspense } from "react";
import OrganizationPage from "./organization-page";
import { Organization } from "@prisma/client";

interface Props {
  params: Promise<{ organizationId: Organization["id"] }>;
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
          <OrganizationPage params={params} />
        </Suspense>
      </Box>
    </Layout>
  );
}
