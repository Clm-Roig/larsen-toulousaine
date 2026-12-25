"use client";

import React, { use, useEffect } from "react";
import {
  Box,
  Flex,
  Stack,
  Text,
  Title,
  Anchor,
  Menu,
  Skeleton,
  LoadingOverlay,
  ActionIcon,
  rem,
  Tooltip,
  Badge,
} from "@mantine/core";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import useScreenSize from "@/hooks/useScreenSize";
import GridViewSkeleton from "@/components/GigList/GridViewSkeleton";
import useBreadcrumbs from "@/hooks/useBreadcrumbs";
import TopMenuBox from "@/components/GigList/GigCard/TopMenuBox";
import {
  IconDots,
  IconEdit,
  IconHome,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import useSearchParams from "@/hooks/useSearchParams";
import useDeleteOrganization from "@/hooks/useDeleteOrganization";
import { useRouter } from "next/navigation";
import useHasPermission from "@/hooks/useHasPermission";
import { Permission } from "@/domain/permissions";
import { Organization } from "@prisma/client";
import {
  EditOrganizationArgs,
  getOrganization,
} from "@/domain/Organization/Organization.webService";
import { OrganizationWithGigs } from "@/domain/Organization/Organization.type";
import useEditOrganization from "@/hooks/useEditOrganization";
import { EditOrganizationDrawer } from "@/components/EditOrganizationDrawer";
import OrganizationInfo from "@/components/OrganizationInfo";

const iconStyle = { width: rem(16), height: rem(16) };

interface Props {
  params: Promise<{ organizationId: Organization["id"] }>;
}

const OrganizationPage = ({ params }: Props) => {
  const { organizationId } = use(params);
  const canEditOrganization = useHasPermission(Permission.EDIT_ORGANIZATION);
  const router = useRouter();
  const { searchParams, setSearchParams } = useSearchParams();
  const isEditing = searchParams.get("edit") === "true";
  const { isXSmallScreen, isSmallScreen } = useScreenSize();
  const { breadcrumbs, setBreadcrumbs } = useBreadcrumbs();

  const {
    data: organization,
    isFetching,
    isSuccess,
    isError,
    refetch,
  } = useQuery<OrganizationWithGigs | null>({
    queryKey: ["organization", organizationId],
    queryFn: async () => await getOrganization(organizationId),
  });

  const isDeletable = organization?.gigs.length === 0;

  const handleOnClose = () => {
    setSearchParams(null);
  };
  const onEditSuccess = async () => {
    handleOnClose();
    await refetch();
  };

  const onDeleteSucess = () => {
    router.back();
  };
  const { isPending, mutate: editOrganization } =
    useEditOrganization(onEditSuccess);
  const { isPending: isDeletePending, mutate: deleteOrganization } =
    useDeleteOrganization(onDeleteSucess);

  useEffect(() => {
    // On query success, update breadcrumb with organization name (instead of id)
    if (
      isSuccess &&
      organization?.name &&
      breadcrumbs.length > 0 &&
      breadcrumbs[breadcrumbs.length - 1].text !== organization.name // to avoid infinite loop
    ) {
      setBreadcrumbs([
        ...breadcrumbs.slice(0, -1),
        {
          href: `/organizations/${organizationId}`,
          text: organization.name,
        },
      ]);
    }
  }, [organization, organizationId, breadcrumbs, isSuccess, setBreadcrumbs]);

  const handleOnSubmit = (formValues: EditOrganizationArgs) => {
    editOrganization(formValues);
  };

  if (isFetching) {
    return (
      <Stack>
        <Skeleton h={32} w={280} />
        <Flex gap="md">
          <Skeleton h={200} w={500} />
          <Stack>
            <Skeleton h={16} w={280} />
            <Skeleton h={16} w={280} />
          </Stack>
        </Flex>
        <Flex direction={{ base: "column", md: "row" }} gap="sm" w="100%">
          <Stack>
            <Skeleton h={16} w={280} />
          </Stack>
        </Flex>
        <GridViewSkeleton />
      </Stack>
    );
  }

  if (isError || !organization) {
    return (
      <Stack ta="center">
        <Text size="xl">Association introuvable ! :(</Text>
        <Anchor href="/" component={Link}>{`Retourner à l'accueil`}</Anchor>
      </Stack>
    );
  }

  return (
    <Box pos="relative">
      {canEditOrganization && (
        <TopMenuBox position="right">
          <Menu position="bottom-end" shadow="sm" withinPortal>
            <LoadingOverlay
              visible={isDeletePending}
              loaderProps={{ size: "sm" }}
            />
            <Menu.Target>
              <ActionIcon
                variant="subtle"
                color="white"
                w="100%"
                h="100%"
                aria-label="gig-menu"
              >
                <IconDots style={{ width: rem(16), height: rem(16) }} />
              </ActionIcon>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item
                leftSection={<IconEdit style={iconStyle} />}
                onClick={() => {
                  setSearchParams(new Map([["edit", "true"]]));
                }}
              >
                Éditer
              </Menu.Item>

              <Menu.Item
                disabled={!isDeletable}
                leftSection={<IconTrash style={iconStyle} />}
                onClick={() => {
                  deleteOrganization(organizationId);
                }}
              >
                {isDeletable ? (
                  "Supprimer"
                ) : (
                  <Tooltip label="Cette association a organisé au moins un concert : vous ne pouvez pas la supprimer.">
                    <span>Supprimer</span>
                  </Tooltip>
                )}
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </TopMenuBox>
      )}
      <Title
        order={1}
        size={isXSmallScreen ? "h3" : isSmallScreen ? "h2" : "h1"}
      >
        {organization.name}
        &nbsp;
        {organization.isLocal && (
          <Badge
            variant="outline"
            p={4}
            leftSection={<IconHome width={"1rem"} />}
            style={{ display: "inline-flex" }} // Revert a Mantine fix, see here : https://github.com/mantinedev/mantine/pull/6629
          >
            Locale
          </Badge>
        )}
        &nbsp;
        {!organization.isActive && (
          <Badge
            variant="outline"
            p={4}
            color="red"
            leftSection={<IconX width={"1rem"} />}
            style={{ display: "inline-flex" }} // Revert a Mantine fix, see here : https://github.com/mantinedev/mantine/pull/6629
          >
            Inactive
          </Badge>
        )}
      </Title>

      <Flex mt="md" direction={{ base: "column", md: "row" }} gap={"md"}>
        <OrganizationInfo organization={organization} />
      </Flex>

      <EditOrganizationDrawer
        editedOrganization={organization}
        opened={isEditing}
        handleOnClose={handleOnClose}
        handleOnSubmit={handleOnSubmit}
        isPending={isPending}
      />
    </Box>
  );
};

export default OrganizationPage;
