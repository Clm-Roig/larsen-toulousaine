import GenresPage from "./genres-page";
import { getMetadata } from "@/utils/metadata";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata = getMetadata({
  title: "Genres",
});

export default function Page() {
  return <GenresPage />;
}
