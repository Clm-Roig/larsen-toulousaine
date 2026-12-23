import ExternalLink from "@/components/ExternalLink";
import Layout from "@/components/Layout";
import { discordInviteLink, paypalLink } from "@/domain/constants";
import { getMetadata } from "@/utils/metadata";
import { Center, Stack, Text, Title } from "@mantine/core";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = getMetadata({
  title: "À propos",
  description:
    "Présentation, principe de fonctionnement, choix éditorial et financement de Larsen Toulousaine",
});

export default function Page() {
  return (
    <Layout title="À propos" withPaper>
      <Center ta="center">
        <Stack maw={650}>
          <Title order={2}>Présentation</Title>
          <Text ta="justify">
            {`Bienvenue sur Larsen Toulousaine, votre agenda metal toulousain !
            L'idée est venue de la communauté toulousaine du webzine `}
            <ExternalLink href="https://metalorgie.com">
              Metalorgie
            </ExternalLink>
            {`. Les annonces de concerts sont dispersées entre différents réseaux,
            pages et groupes Facebook. Nous souhaitons donc agréger toutes ces
            infos sur un site web clair, pratique et ergonomique.`}
          </Text>
          <Title order={2}>Principe de fonctionnement</Title>
          <Text ta="justify">
            {`La saisie de concerts s'effectue manuellement par une équipe de
            modérateur·rices. Vous pouvez suggérer d'ajouter un concert à Larsen
            Toulousaine via notre serveur `}
            <ExternalLink href={discordInviteLink}>Discord</ExternalLink>
            {`, dans le salon `}
            <i>concerts-à-ajouter</i>.
          </Text>

          <Title order={2}>Choix éditorial</Title>
          <Text ta="justify">
            {`L'équipe de Larsen Toulousaine se réserve le droit de ne pas mentionner certaines salles 
			ou concerts si elle estime que des personnes faisant partie des groupes et du staff des salles 
			ont eu des comportements ou paroles problématiques. Ces comportements sont laissés à la libre 
			appréciation des modérateur·rices qui en discutent en interne, selon leurs propres critères et 
			sur la base d'informations qu'iels estiment pertinentes.`}
          </Text>
          <Title order={2}>Financement</Title>
          <Text ta="justify">
            {`Bien que notre travail soit bénévole, l'hébergement du site ainsi que son nom de domaine nous coûte de l'argent tous les mois. Nous nous tournons donc vers vous, notre communauté, pour financer l'agenda. 
            Il est possible de faire un don via PayPal ici : `}
            <ExternalLink href={paypalLink}>{paypalLink}</ExternalLink>
          </Text>
        </Stack>
      </Center>
    </Layout>
  );
}
