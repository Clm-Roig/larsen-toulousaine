import { Suspense } from "react";
import Layout from "@/components/Layout";
import { Center, Loader } from "@mantine/core";
import AddOrganization from "./add-organization-page";
import { getMetadata } from "@/utils/metadata";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata = getMetadata({
  title: "Ajout d'association",
});

export default function Page() {
  return (
    <Layout title="Ajouter une association" withPaper>
      <Center>
        <Suspense fallback={<Loader />}>
          <AddOrganization />
        </Suspense>
      </Center>
    </Layout>
  );
}
