import { Suspense } from "react";
import AssosPage from "./assos-page";
import { Center, Loader } from "@mantine/core";
import { getMetadata } from "@/utils/metadata";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata = getMetadata({
  title: "Associations",
});

export default function Page() {
  return (
    <Suspense
      fallback={
        <Center h={200}>
          <Loader />
        </Center>
      }
    >
      <AssosPage />
    </Suspense>
  );
}
