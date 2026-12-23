"use client";

import {
  Anchor,
  Text,
  Paper,
  Flex,
  ActionIcon,
  Group,
  Stack,
} from "@mantine/core";
import {
  IconBrandDiscord,
  IconBrandFacebook,
  IconBrandPaypal,
} from "@tabler/icons-react";
import Link from "next/link";
import {
  discordInviteLink,
  facebookLink,
  paypalLink,
} from "@/domain/constants";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import ExternalLink from "@/components/ExternalLink";
import { useCurrentDate } from "@/hooks/useCurrentDate";

export default function Footer() {
  const { status } = useSession();
  const currentDate = useCurrentDate();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.push("/");
  };

  return (
    <Paper w="100%" mt={0} p="sm">
      {/* Can't use AppShell.Footer because it's sticking above the content on mobile view */}
      <Stack>
        <Stack ta="center" gap="xs">
          <Flex
            align={{ base: "center" }}
            gap="sm"
            direction={{ base: "column", sm: "row" }}
            justify="center"
          >
            <Text size="sm">
              Développé par{" "}
              <ExternalLink href="https://clm-roig.github.io/">
                Clément ROIG
              </ExternalLink>{" "}
              © {currentDate?.getFullYear()}
              {" | "}
              <ExternalLink href="https://github.com/Clm-Roig/larsen-toulousaine">
                Code source
              </ExternalLink>
              {" | "}
              <Anchor component={Link} href="/mentions-legales">
                Mentions légales
              </Anchor>
              {" | "}
              {status === "unauthenticated" && (
                <Anchor component={Link} href="/api/auth/signin">
                  Se connecter
                </Anchor>
              )}
              {status === "authenticated" && (
                <Anchor component="button" onClick={handleSignOut}>
                  Se déconnecter
                </Anchor>
              )}
            </Text>
            <Group>
              <ActionIcon
                component={Link}
                aria-label="Faire un don via PayPal"
                href={paypalLink}
                target="_blank"
              >
                <IconBrandPaypal />
              </ActionIcon>
              <ActionIcon
                component={Link}
                aria-label="Nous rejoindre sur Discord"
                href={discordInviteLink}
                target="_blank"
              >
                <IconBrandDiscord />
              </ActionIcon>
              <ActionIcon
                component={Link}
                aria-label="Nous suivre sur Facebook"
                href={facebookLink}
                target="_blank"
              >
                <IconBrandFacebook />
              </ActionIcon>
            </Group>
          </Flex>
        </Stack>
      </Stack>
    </Paper>
  );
}
