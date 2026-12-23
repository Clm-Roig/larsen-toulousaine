import { Suspense } from "react";
import Layout from "@/components/Layout";
import { Center, Loader } from "@mantine/core";
import AddGenre from "./add-genre-page";
import { getMetadata } from "@/utils/metadata";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata = getMetadata({
  title: "Ajout de genre",
});

export default function Page() {
  return (
    <Layout title="Ajouter un genre" withPaper>
      <Center>
        <Suspense fallback={<Loader />}>
          <AddGenre />
        </Suspense>
      </Center>
    </Layout>
  );
}
