import AssosPage from "./assos-page";
import { getMetadata } from "@/utils/metadata";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = getMetadata({
  title: "Associations",
  description: "Les associations metal, hardcore et punk à Toulouse",
});

export default function Page() {
  return <AssosPage />;
}
