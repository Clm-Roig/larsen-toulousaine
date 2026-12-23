"use client";

import PasswordChangeForm from "@/components/PasswordChangeForm";
import { getRoleLabel } from "@/domain/User/User.service";
import {
  UpdatePasswordValues,
  updatePassword,
} from "@/domain/User/User.webService";
import {
  Box,
  Center,
  Divider,
  Skeleton,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { isPending, isSuccess, mutate, error } = useMutation({
    mutationFn: async (values: UpdatePasswordValues) => {
      await updatePassword(values);
    },
    onSuccess: () => {
      notifications.show({
        color: "green",
        message: "Mot de passe mis à jour avec succès !",
      });
      router.push("/admin");
    },
    onError: () => {
      notifications.show({
        color: "red",
        message: "Erreur lors de la mise à jour du mot de passe",
      });
    },
  });

  const isSessionLoading = status === "loading";

  return (
    <Center>
      <Stack>
        <Box>
          <Title order={2} mb="sm">
            Mes informations
          </Title>
          {isSessionLoading ? (
            <>
              <Skeleton height={20} width={240} mb={8} />
              <Skeleton height={20} width={240} mb={8} />
              <Skeleton height={20} width={240} mb={8} />
            </>
          ) : (
            <Text>
              <Text>
                <Text span fw="bold">
                  Pseudo :
                </Text>{" "}
                {session?.user.pseudo}
              </Text>
              <Text>
                <Text span fw="bold">
                  Email :
                </Text>{" "}
                {session?.user.email}
              </Text>
              <Text>
                <Text span fw="bold">
                  Role :
                </Text>{" "}
                {session?.user.role && getRoleLabel(session.user.role)}
              </Text>
            </Text>
          )}
        </Box>

        <Box w={350}>
          <Title order={2} mb={"sm"}>
            Modifier mon mot de passe
          </Title>
          <PasswordChangeForm
            isLoading={isPending}
            onSubmit={mutate}
            isSuccess={isSuccess}
          />
          {error && (
            <>
              <Divider my={"sm"} />
              <Text c="red">{error.message}</Text>
            </>
          )}
        </Box>
      </Stack>
    </Center>
  );
}
