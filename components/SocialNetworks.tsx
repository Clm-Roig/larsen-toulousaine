import { ActionIcon, Flex, FlexProps } from "@mantine/core";
import { IconBrandFacebook, IconBrandInstagram } from "@tabler/icons-react";
import Link from "next/link";

type Props = {
  facebookUrl?: string | null;
  instagramUrl?: string | null;
} & FlexProps;

export function SocialNetworks({
  facebookUrl,
  instagramUrl,
  ...flexProps
}: Props) {
  return (
    <>
      {(facebookUrl ?? instagramUrl) && (
        <Flex gap="xs" {...flexProps}>
          {facebookUrl && (
            <ActionIcon
              component={Link}
              aria-label={`Lien Facebook`}
              href={facebookUrl}
              target="_blank"
            >
              <IconBrandFacebook />
            </ActionIcon>
          )}
          {instagramUrl && (
            <ActionIcon
              component={Link}
              aria-label={`Lien Instagram`}
              href={instagramUrl}
              target="_blank"
            >
              <IconBrandInstagram />
            </ActionIcon>
          )}
        </Flex>
      )}
    </>
  );
}
