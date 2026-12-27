import { ReactNode } from "react";
import {
  Badge,
  Flex,
  Stack,
  Text,
  Alert,
  Divider,
  Group,
  Anchor,
} from "@mantine/core";
import dayjs from "@/lib/dayjs";
import { capitalize, isMobile } from "@/utils/utils";
import ExternalLink from "@/components/ExternalLink";
import {
  IconCalendar,
  IconCurrencyEuro,
  IconEdit,
  IconHome,
  IconInfoCircle,
  IconMapPin,
  IconMusic,
  IconUsersGroup,
  IconX,
} from "@tabler/icons-react";
import Price from "@/components/Price";
import GenreBadge from "@/components/GenreBadge";
import AddGigToCalendarButton from "@/components/AddGigToCalendarButton";
import useScreenSize from "@/hooks/useScreenSize";
import { CompleteGig } from "@/domain/Gig/Gig.type";
import SoldOutIcon from "@/components/SoldOutIcon";
import { getSortedGenres } from "@/domain/Band/Band.service";
import UnsafeIcon, { UnsafeType } from "./UnsafeIcon";
import Link from "next/link";
import IsATributeBadge from "@/components/IsATributeBadge";
import IsADJBadge from "@/components/IsADJBadge";
import useHasPermission from "@/hooks/useHasPermission";
import { Permission } from "@/domain/permissions";
import Metadata from "@/components/Metadata";

const Row = ({ children }: { children: ReactNode }) => (
  <Flex gap={{ base: "xs", sm: "md" }} align="center">
    {children}
  </Flex>
);

const IconBlock = ({ children }) => <Flex>{children}</Flex>;

interface Props {
  gig: CompleteGig;
}

export default function GigInfoRight({ gig }: Props) {
  const canEditBand = useHasPermission(Permission.EDIT_BAND);
  const { isXSmallScreen, isSmallScreen } = useScreenSize();
  const {
    authorId,
    bands,
    createdAt,
    description,
    date,
    endDate,
    sourceUrl,
    hasTicketReservationLink,
    isAcceptingBankCard,
    isCanceled,
    isSoldOut,
    organization,
    place,
    price,
    ticketReservationLink,
    updatedAt,
  } = gig;
  const { latitude, longitude } = place;
  const addressAndCity =
    place.address && place.city
      ? `${place.address} - ${place.city.toUpperCase()}`
      : undefined;
  const iconProps = {
    size: isXSmallScreen ? 20 : 28,
  };
  const formatDate = (date: Date) =>
    capitalize(
      dayjs(date).format(isXSmallScreen ? "DD/MM/YYYY" : "dddd DD MMMM YYYY"),
    );

  const mobileGeoUrl = `geo:${place.latitude},${place.longitude}?q=${encodeURIComponent(
    `${place.name} ${addressAndCity}`,
  )}`;

  const desktopGoogleMapsParams = new URLSearchParams({
    api: "1",
    destination: `${place.latitude},${place.longitude}`,
  });

  const desktopUrl = `https://www.google.com/maps/dir/?${desktopGoogleMapsParams.toString()}`;

  return (
    <Flex direction="column" gap="md" w="100%">
      {isCanceled && (
        <Alert
          color="red.9"
          title="CONCERT ANNULÉ"
          icon={<IconX />}
          p={"sm"}
          styles={{
            title: {
              marginBottom: 0,
            },
          }}
        />
      )}

      <Row>
        <IconBlock>
          <IconCalendar {...iconProps} />
        </IconBlock>
        <Divider orientation="vertical" />
        <Badge size={isSmallScreen ? "lg" : "xl"}>
          {endDate
            ? `${formatDate(date)} - ${formatDate(endDate)}`
            : formatDate(date)}
        </Badge>
        {!isCanceled && <AddGigToCalendarButton gig={gig} />}
      </Row>

      {bands.length > 0 && (
        <Row>
          <IconBlock>
            <IconMusic {...iconProps} />
          </IconBlock>
          <Divider orientation="vertical" />
          <Stack gap={4}>
            {bands
              .sort((b1, b2) => b1.order - b2.order)
              .map((band) => (
                <Flex
                  key={band.id}
                  rowGap={0}
                  columnGap="xs"
                  wrap="wrap"
                  align="center"
                >
                  <Anchor component={Link} href={`/groupes/${band.id}`}>
                    {band.name}
                  </Anchor>
                  {!band.isSafe && <UnsafeIcon unsafeType={UnsafeType.BAND} />}
                  <Flex columnGap={4}>
                    {getSortedGenres(band.genres).map((genre) => (
                      <GenreBadge key={genre.id} genre={genre} />
                    ))}
                  </Flex>
                  {band.isATribute && <IsATributeBadge />}
                  {band.isADJ && <IsADJBadge />}
                  {band.isLocal && (
                    <Badge
                      variant="outline"
                      p={4}
                      leftSection={<IconHome width={"1rem"} />}
                      style={{ display: "inline-flex" }} // Revert a Mantine fix, see here : https://github.com/mantinedev/mantine/pull/6629
                    >
                      Local
                    </Badge>
                  )}
                  {canEditBand && (
                    <Anchor
                      component={Link}
                      href={`/groupes/${band.id}?edit=true`}
                    >
                      <IconEdit size="1rem" style={{ verticalAlign: "top" }} />
                    </Anchor>
                  )}
                </Flex>
              ))}
          </Stack>
        </Row>
      )}

      {(!!price || price === 0 || ticketReservationLink) && (
        <Row>
          <IconBlock>
            <IconCurrencyEuro {...iconProps} />
          </IconBlock>
          <Divider orientation="vertical" />
          <Stack gap={4}>
            <Group>
              {(!!price || price === 0) && <Price value={price} />}
              {isSoldOut && <SoldOutIcon />}
            </Group>
            {ticketReservationLink && (
              <ExternalLink href={ticketReservationLink}>
                Réserver une place
              </ExternalLink>
            )}
            {hasTicketReservationLink === false && (
              <Text>Pas de billetterie</Text>
            )}
            {isAcceptingBankCard === true && (
              <Text>
                CB <b>acceptée</b> sur place
              </Text>
            )}
            {isAcceptingBankCard === false && (
              <Text>
                CB <b>non-acceptée</b> sur place
              </Text>
            )}
          </Stack>
        </Row>
      )}

      <Row>
        <IconBlock>
          <IconMapPin {...iconProps} />
        </IconBlock>
        <Divider orientation="vertical" />
        <Stack gap={0}>
          <Group gap="xs" style={{ alignItems: "center" }}>
            {place.website ? (
              <ExternalLink href={place.website} fw="bold">
                {place.name}
              </ExternalLink>
            ) : (
              <Text fw="bold">{place.name}</Text>
            )}
            {!place.isSafe && <UnsafeIcon unsafeType={UnsafeType.PLACE} />}
          </Group>
          {addressAndCity && (
            <>
              <Text>{addressAndCity}</Text>
              {longitude && latitude && (
                <ExternalLink href={isMobile() ? mobileGeoUrl : desktopUrl}>
                  S&apos;y rendre
                </ExternalLink>
              )}
            </>
          )}
        </Stack>
      </Row>

      {!!description && (
        <Row>
          <IconBlock>
            <IconInfoCircle {...iconProps} />
          </IconBlock>
          <Divider orientation="vertical" />
          <Text flex={1} style={{ whiteSpace: "pre-line" }}>
            {description}
          </Text>
        </Row>
      )}

      {!!organization && (
        <Row>
          <IconBlock>
            <IconUsersGroup {...iconProps} />
          </IconBlock>
          <Divider orientation="vertical" />
          <Text>
            Organisé par{" "}
            <Anchor
              component={Link}
              href={`assos/${organization.id}`}
              aria-label={`Page Larsen Toulousaine de l'association ${organization.name}`}
            >
              {organization.name}
            </Anchor>
          </Text>
        </Row>
      )}

      {sourceUrl && (
        <ExternalLink href={sourceUrl} aria-label="URL de la source">
          Plus d&apos;infos
        </ExternalLink>
      )}
      <Metadata
        authorId={authorId}
        createdAt={createdAt}
        updatedAt={updatedAt}
        withDivider
      />
    </Flex>
  );
}
