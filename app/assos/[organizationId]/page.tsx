import { Box, Center, Loader } from "@mantine/core";
import Layout from "@/components/Layout";
import { Suspense } from "react";
import OrganizationPage from "./organization-page";
import { Organization } from "@prisma/client";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

interface Props {
  params: Promise<{ organizationId: Organization["id"] }>;
}

export default async function Page({ params }: Props) {
  const { organizationId } = await params;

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
          <OrganizationPage organizationId={organizationId} />
        </Suspense>
      </Box>
    </Layout>
  );
}
