import { Metadata } from "next";
import UsersPage from "./users-page";
import { getMetadata } from "@/utils/metadata";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = getMetadata({
  title: "Utilisateur·ices",
});

export default function Page() {
  return <UsersPage />;
}
